import babel from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';
import commonjs from '@rollup/plugin-commonjs';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import yaml from '@rollup/plugin-yaml';
import fs from 'fs';
import pkg from './package.json';
import typescript from '@rollup/plugin-typescript';

const SRC_DEFAULT = '_javascript';
const DIST_DEFAULT = 'assets/js/dist';

const SRC_PWA = `${SRC_DEFAULT}/pwa`;
const DIST_PWA = '_app';

const banner = `/*!
 * ${pkg.name} v${pkg.version} | © ${pkg.since} ${pkg.author} | ${pkg.license} Licensed | ${pkg.homepage}
 */`;

const isProd = process.env.BUILD === 'production';

function cleanup(...directories) {
  for (const dir of directories) {
    fs.rm(dir, { recursive: true, force: true }, (err) => {
      if (err) {
        console.error(`Failed to remove directory ${dir}: ${err}`);
      }
    });
  }
}

function build(filename, opts = {}) {
  const src = opts.src || SRC_DEFAULT;
  const dist = opts.dist || DIST_DEFAULT;

  return {
    input: `${src}/${filename}.js`,
    output: {
      file: `${dist}/${filename}.min.js`,
      format: 'iife',
      name: 'Chirpy',
      banner,
      sourcemap: !isProd
    },
    watch: {
      include: `${src}/**`
    },
    plugins: [
      babel({
        babelHelpers: 'bundled',
        presets: ['@babel/env'],
        plugins: ['@babel/plugin-transform-class-properties']
      }),
      nodeResolve(),
      yaml(),
      isProd && terser()
    ]
  };
}

cleanup(DIST_DEFAULT, DIST_PWA);

const gameDirectory = 'assets/js/games';
const gameOutputDirectory = 'assets/js/dist/games';

const gameBuilds = fs
  .readdirSync(gameDirectory)
  .filter((filename) => filename.endsWith('.ts'))
  .map((filename) => {
    const name = filename.replace(/\.ts$/, '');

    return {
      input: `${gameDirectory}/${filename}`,
      output: {
        file: `${gameOutputDirectory}/${name}.min.js`,
        format: 'es',
        inlineDynamicImports: true,
        sourcemap: !isProd
      },
      plugins: [
        typescript({
          compilerOptions: {
            outDir: gameOutputDirectory
          }
        }),
        commonjs(),
        nodeResolve(),
        isProd && terser()
      ]
    };
  });

export default process.env.GAMES_ONLY
  ? gameBuilds : [
  build('commons'),
  build('home'),
  build('categories'),
  build('page'),
  build('post'),
  build('misc'),
  build('app', { src: SRC_PWA, dist: DIST_PWA }),
  build('sw', { src: SRC_PWA, dist: DIST_PWA }),
  {
    input: 'assets/js/games/snake.ts',
    output: {
      file: 'assets/js/dist/games/snake.min.js',
      format: 'es',
      inlineDynamicImports: true,
      sourcemap: !isProd
    },
    plugins: [
      typescript({
        compilerOptions: {
          outDir: 'assets/js/dist/games'
        }
      }),
      commonjs(),
      nodeResolve(),
      isProd && terser()
    ]
    },
    ...gameBuilds
];
