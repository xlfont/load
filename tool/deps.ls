# cli dependencies are optional peer dependencies so they are not installed along with the browser library.
# check them before use, and show how to install the missing ones.
require! <[fs path]>
pkg = require path.join(__dirname, '../package.json')
names = [k for k, v of (pkg.peerDependenciesMeta or {}) when v.optional]
missing = names.filter -> try (require.resolve(it); false) catch e => true
if missing.length =>
  list = missing.map(-> "\"#it@#{pkg.peerDependencies[it]}\"").join(' ')
  run = names.map(-> "-p \"#it@#{pkg.peerDependencies[it]}\"").join(' ')
  script = try fs.realpathSync(process.argv.1) catch e => ''
  cmd = [k for k, v of (pkg.bin or {}) when path.resolve(__dirname, '..', v) == script].0 or 'xfl'
  console.error """
  [#{pkg.name}] missing cli dependencies: #{missing.join(', ')}
  install them in your project:

    npm i -D #list

  or run without installing:

    npx -p #{pkg.name} #run #cmd ...

  """
  process.exit 1
