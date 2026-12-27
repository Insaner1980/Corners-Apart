@{
    Sources = @('tools')
    JavaScriptOnly = $true
    ScriptExtractor = 'tools/source.mjs'
    Commands = @{
        tc = @('node', 'tools/corners-check.mjs', 'tc')
        full = @('node', 'tools/corners-check.mjs', 'full')
        bc = @('node', 'tools/corners-check.mjs', 'bc')
        gc = @('node', 'tools/corners-check.mjs', 'gc')
        save = @('node', 'tools/corners-check.mjs', 'save')
        ui = @('node', 'tools/corners-check.mjs', 'ui')
        perf = @('node', 'tools/corners-check.mjs', 'perf')
        a11y = @('node', 'tools/corners-check.mjs', 'a11y')
        rs = @('node', 'tools/corners-check.mjs', 'rs')
    }
}
