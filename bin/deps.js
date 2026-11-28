(function(){
  var fs, path, pkg, names, res$, k, ref$, v, missing, list, run, script, e, cmd;
  fs = require('fs');
  path = require('path');
  pkg = require(path.join(__dirname, '../package.json'));
  res$ = [];
  for (k in ref$ = pkg.peerDependenciesMeta || {}) {
    v = ref$[k];
    if (v.optional) {
      res$.push(k);
    }
  }
  names = res$;
  missing = names.filter(function(it){
    var e;
    try {
      require.resolve(it);
      return false;
    } catch (e$) {
      e = e$;
      return true;
    }
  });
  if (missing.length) {
    list = missing.map(function(it){
      return "\"" + it + "@" + pkg.peerDependencies[it] + "\"";
    }).join(' ');
    run = names.map(function(it){
      return "-p \"" + it + "@" + pkg.peerDependencies[it] + "\"";
    }).join(' ');
    script = (function(){
      try {
        return fs.realpathSync(process.argv[1]);
      } catch (e$) {
        e = e$;
        return '';
      }
    }());
    cmd = (function(){
      var ref$, results$ = [];
      for (k in ref$ = pkg.bin || {}) {
        v = ref$[k];
        if (path.resolve(__dirname, '..', v) === script) {
          results$.push(k);
        }
      }
      return results$;
    }())[0] || 'xfl';
    console.error("[" + pkg.name + "] missing cli dependencies: " + missing.join(', ') + "\ninstall them in your project:\n\n  npm i -D " + list + "\n\nor run without installing:\n\n  npx -p " + pkg.name + " " + run + " " + cmd + " ...\n");
    process.exit(1);
  }
}).call(this);
