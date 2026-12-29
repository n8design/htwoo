#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const yargs = require('yargs');

/**
 * Release script for @n8d/htwoo-core and @n8d/htwoo-patterns.
 *
 * The order:
 *  1. checks: clean working tree, versions in sync, the tag is free, CHANGELOG.md has a "## Unreleased" section
 *  2. tests: the core package build and both packages' tests
 *  3. the version is set in the style guide and both packages (no tag yet)
 *  4. the "## Unreleased" heading in CHANGELOG.md becomes "## <version> (<date>)"
 *  5. both packages are built and packed into release-packs/<version>/
 *  6. one release commit, and the annotated tag htwoo-core-v<version> on it
 *  7. the packed tarballs are published, core first (htwoo-patterns peers on that exact core version)
 *  8. the commit and the tag are pushed to <remote> (default origin)
 *
 * --dry-run runs 1 to 6 and `npm publish --dry-run` on the tarballs; it publishes and pushes nothing. The commit
 * and the tag stay local, so they can be inspected or pushed to a fork by hand.
 */

class HtwooReleaseManager {
  constructor() {
    this.projectRoot = path.resolve(__dirname, '..');
    this.repoRoot = path.resolve(this.projectRoot, '..');
    this.corePackagePath = path.join(this.repoRoot, 'packages', 'htwoo-core');
    this.patternsPackagePath = path.join(this.repoRoot, 'packages', 'htwoo-patterns');
    this.changelogPath = path.join(this.projectRoot, 'CHANGELOG.md');
    this.unreleasedHeading = /^## Unreleased[ \t]*$/m;
  }

  exec(command, options = {}) {
    console.log(`🔄 Executing: ${command}`);
    return execSync(command, {
      stdio: 'inherit',
      cwd: options.cwd || this.projectRoot,
      ...options
    });
  }

  read(command) {
    return execSync(command, { cwd: this.repoRoot, encoding: 'utf8' }).trim();
  }

  currentVersion() {
    return JSON.parse(fs.readFileSync(path.join(this.projectRoot, 'package.json'), 'utf8')).version;
  }

  nextVersion(options) {
    if (options.version) {
      if (!/^\d+\.\d+\.\d+$/.test(options.version)) {
        throw new Error(`Invalid version: ${options.version}. Expected X.Y.Z`);
      }
      return options.version;
    }
    if (!options.bump) {
      throw new Error('Specify --bump patch|minor|major or --version X.Y.Z');
    }
    const [major, minor, patch] = this.currentVersion().split('.').map(Number);
    switch (options.bump) {
      case 'major': return `${major + 1}.0.0`;
      case 'minor': return `${major}.${minor + 1}.0`;
      default: return `${major}.${minor}.${patch + 1}`;
    }
  }

  tagName(version) {
    return `htwoo-core-v${version}`;
  }

  checkPrerequisites(version, skipGitCheck = false) {
    console.log('🔍 Checking prerequisites...');

    if (skipGitCheck) {
      console.log('⚠️  Skipping git status check');
    } else if (this.read('git status --porcelain') !== '') {
      throw new Error('The working tree is not clean. Commit or set aside your changes first.');
    }

    const branch = this.read('git branch --show-current');
    if (branch !== 'main') {
      console.warn(`⚠️  You are on '${branch || 'a detached HEAD'}', not main`);
    }

    this.exec('node scripts/sync-versions.js check');

    if (version) {
      const tag = this.tagName(version);
      if (this.read(`git tag -l "${tag}"`) !== '') {
        throw new Error(`The tag ${tag} already exists.`);
      }
      const changelog = fs.readFileSync(this.changelogPath, 'utf8');
      if (!this.unreleasedHeading.test(changelog)) {
        throw new Error('htwoo-core/CHANGELOG.md has no "## Unreleased" section. Write the release notes there first.');
      }
    }

    console.log('✅ Prerequisites check passed');
  }

  runTests() {
    console.log('🧪 Running tests...');
    this.exec('npm run build:package');
    // The patterns package's test checks the built package, so build it first.
    this.exec('npm run build:patterns-package');
    this.exec('npm test', { cwd: this.corePackagePath });
    this.exec('npm test', { cwd: this.patternsPackagePath });
    console.log('✅ All tests passed');
  }

  setVersion(version) {
    console.log(`📌 Setting version ${version}...`);
    this.exec(`node scripts/sync-versions.js sync ${version}`);
    // The root lockfile records the workspaces' versions too.
    this.exec('npm install --package-lock-only --ignore-scripts --no-audit --no-fund', { cwd: this.repoRoot });
  }

  dateChangelog(version) {
    console.log('📝 Dating the changelog...');
    const date = new Date().toISOString().slice(0, 10);
    const changelog = fs.readFileSync(this.changelogPath, 'utf8');
    fs.writeFileSync(this.changelogPath, changelog.replace(this.unreleasedHeading, `## ${version} (${date})`));
    console.log(`✅ "## Unreleased" is now "## ${version} (${date})"`);
  }

  buildPackages() {
    console.log('🏗️  Building the packages...');
    this.exec('npm run build:package');
    this.exec('npm run build:patterns-package');
  }

  buildAndPack(version) {
    this.buildPackages();

    const packDir = path.join(this.repoRoot, 'release-packs', version);
    fs.rmSync(packDir, { recursive: true, force: true });
    fs.mkdirSync(packDir, { recursive: true });

    // npm pack runs each package's prepack check (versions in sync, the patterns package complete).
    const pack = cwd => {
      console.log(`🔄 Executing: npm pack in ${path.relative(this.repoRoot, cwd)}`);
      const out = execSync(`npm pack --json --pack-destination "${packDir}"`, {
        cwd,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'inherit']
      });
      const [info] = JSON.parse(out.slice(out.indexOf('[')));
      console.log(`📦 ${info.filename}: ${info.entryCount} files`);
      return path.join(packDir, info.filename);
    };

    const tarballs = [pack(this.corePackagePath), pack(this.patternsPackagePath)];
    console.log(`✅ Packed into ${path.relative(this.repoRoot, packDir)}/`);
    return tarballs;
  }

  commitAndTag(version, message) {
    const tag = this.tagName(version);
    console.log(`🏷️  Committing and tagging ${tag}...`);

    // Only tracked files: the three package.json, the lockfile, CHANGELOG.md and the core package's README copy.
    this.exec('git add -u', { cwd: this.repoRoot });
    const untracked = this.read('git ls-files --others --exclude-standard');
    if (untracked !== '') {
      console.warn(`⚠️  Untracked files are left out of the release commit:\n${untracked}`);
    }
    this.exec(`git commit -m "chore(release): Release htwoo-core ${version}"`, { cwd: this.repoRoot });
    this.exec(`git tag -a "${tag}" -m "${message || `Release htwoo-core v${version}`}"`, { cwd: this.repoRoot });
    console.log(`✅ ${tag} is on ${this.read('git rev-parse --short HEAD')}`);
    return tag;
  }

  publish(tarballs, dryRun) {
    console.log(dryRun ? '🧪 npm publish dry run...' : '📦 Publishing to npm...');
    // Core first: htwoo-patterns peers on this exact htwoo-core version.
    for (const tarball of tarballs) {
      this.exec(`npm publish "${tarball}"${dryRun ? ' --dry-run' : ''}`, { cwd: this.repoRoot });
    }
  }

  push(tag, remote) {
    console.log(`🚀 Pushing the release commit and ${tag} to ${remote}...`);
    this.exec(`git push ${remote} HEAD:main`, { cwd: this.repoRoot });
    this.exec(`git push ${remote} refs/tags/${tag}`, { cwd: this.repoRoot });
  }

  release(options) {
    try {
      const version = this.nextVersion(options);
      console.log(`🚀 Releasing htwoo-core ${this.currentVersion()} → ${version}${options.dryRun ? ' (dry run)' : ''}\n`);

      this.checkPrerequisites(version, options.skipGitCheck);
      if (!options.skipTests) {
        this.runTests();
      }
      this.setVersion(version);
      this.dateChangelog(version);
      const tarballs = this.buildAndPack(version);
      const tag = this.commitAndTag(version, options.message);

      if (options.dryRun) {
        this.publish(tarballs, true);
        console.log(`\n✅ Dry run done. Nothing was published or pushed.`);
        console.log(`ℹ️  The release commit and ${tag} are local. To undo: git tag -d ${tag} && git reset --hard HEAD~1`);
        return;
      }

      if (!options.skipPublish) {
        this.publish(tarballs, false);
      }
      if (!options.skipGit) {
        this.push(tag, options.remote);
      }
      console.log('\n🎉 Release done.');
    } catch (error) {
      console.error('\n❌ Release failed:', error.message);
      process.exit(1);
    }
  }
}

const releaseManager = new HtwooReleaseManager();

yargs(process.argv.slice(2))
  .usage('Usage: $0 <command> [options]')
  .version(false)
  .command('release', 'Version, changelog, pack, commit, tag, publish and push', {
    bump: {
      describe: 'Version bump type',
      choices: ['patch', 'minor', 'major'],
      conflicts: 'version'
    },
    version: {
      describe: 'Specific version to set (e.g., 2.10.0)',
      type: 'string',
      conflicts: 'bump'
    },
    message: {
      alias: 'm',
      describe: 'Tag message',
      type: 'string'
    },
    remote: {
      describe: 'Git remote to push the release commit and tag to',
      type: 'string',
      default: 'origin'
    },
    'dry-run': {
      describe: 'Version, changelog, pack, commit and tag locally; npm publish --dry-run; push nothing',
      type: 'boolean',
      default: false
    },
    'skip-tests': {
      describe: 'Skip the tests',
      type: 'boolean',
      default: false
    },
    'skip-publish': {
      describe: 'Skip npm publish',
      type: 'boolean',
      default: false
    },
    'skip-git': {
      describe: 'Skip git push',
      type: 'boolean',
      default: false
    },
    'skip-git-check': {
      describe: 'Skip the clean working tree check',
      type: 'boolean',
      default: false
    }
  }, argv => {
    releaseManager.release(argv);
  })
  .command('check', 'Check prerequisites only', {}, () => {
    try {
      releaseManager.checkPrerequisites();
      console.log('✅ All checks passed - ready for release');
    } catch (error) {
      console.error('❌ Prerequisites check failed:', error.message);
      process.exit(1);
    }
  })
  .command('test', 'Run tests only', {}, () => {
    try {
      releaseManager.runTests();
    } catch (error) {
      console.error('❌ Tests failed:', error.message);
      process.exit(1);
    }
  })
  .command('build', 'Build both packages only', {}, () => {
    try {
      releaseManager.buildPackages();
    } catch (error) {
      console.error('❌ Build failed:', error.message);
      process.exit(1);
    }
  })
  .demandCommand(1, 'You must specify a command')
  .example('$0 release --bump minor --dry-run', 'Rehearse a minor release without publishing or pushing')
  .example('$0 release --bump minor', 'Release a minor version')
  .example('$0 release --version 3.0.0', 'Release a specific version')
  .example('$0 check', 'Check if ready for release')
  .help()
  .alias('h', 'help')
  .argv;
