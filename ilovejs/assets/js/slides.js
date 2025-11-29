/*
  {
    text: string,
    type?: string,
    skipRun?: boolean,
    result?: any,
    style?: string,
    styleResult?: string,
    dontFormatString?: boolean,
    keepCurrent?: boolean,
    noCursor?: boolean,
    typeResult?: boolean,
    writingSpeed?: number,
    writingSpeedRandomness?: number,
    autoRun?: boolean,
    phase?: number
  }
*/

const accent = [
  { text: "That's weird but ...", skipRun: true, typeResult: true },
  { text: "We ❤️ JavaScript", skipRun: true, keepCurrent: true, typeResult: true },
];

window.INTRO = [
  {
    text: "",
    skipRun: true,
    styleResult: "font-size:0.5em; line-height: 1.3em;",
    typeResult: true
  },
  {
    text: "Hey!",
    result: "Uncaught SyntaxError: Unexpected token '!'",
    dontFormatString: true,
    styleResult: "font-size:0.5em; line-height: 1.3em; color: #ff9292;",
    typeResult: true
  },
  {
    text: "Hey",
    result: "Uncaught ReferenceError: Hey is not defined",
    dontFormatString: true,
    keepCurrent: true,
    styleResult: "font-size:0.5em; line-height: 1.3em; color: #ff9292;",
    typeResult: true
  },
  {
    text: '@const@ %greeting% = "Hey!"',
    result: "'greeting' is declared but its value is never read.",
    dontFormatString: true,
    keepCurrent: true,
    writingSpeed: 150,
    style: "font-size:0.7em; line-height: 1.5em;",
    styleResult: "font-size:0.4em; line-height: 1.3em; color: #ff9292;",
    typeResult: true
  },
  {
    text: "console.log(greeting)",
    result: "Hey!",
    keepCurrent: true,
    writingSpeed: 150,
    style: "font-size:0.6em; line-height: 1.4em;",
    styleResult: "font-size:1.2em; line-height: 1.3em;",
    typeResult: true
  },
  {
    text: '@const@ %name% = "Krasimir"',
    result: "undefined",
    writingSpeed: 150,
    style: "font-size:0.6em; line-height: 1.4em;",
    skipRun: true,
    typeResult: true
  },
  {
    text: '@const@ %job% = "Senior developer"',
    result: "undefined",
    writingSpeed: 150,
    style: "font-size:0.6em; line-height: 1.4em;",
    keepCurrent: true,
    skipRun: true,
    typeResult: true
  },
  {
    text: '@const@ %exp% = new Date("2004-05-01")',
    result: "undefined",
    writingSpeed: 150,
    style: "font-size:0.6em; line-height: 1.4em;",
    keepCurrent: true,
    skipRun: true,
    typeResult: true
  },
  {
    text: "%name% + %job% + %exp%",
    result: "vibe code restoration specialist",
    dontFormatString: true,
    style: "font-size:0.6em; line-height: 1.4em;",
    keepCurrent: true,
    typeResult: true
  },
  { text: "I ❤️ JavaScript", skipRun: true, typeResult: true },
  { text: "You ❤️ JavaScript", skipRun: true, keepCurrent: true, typeResult: true },
  { text: "So, we ...", skipRun: true, keepCurrent: true, typeResult: true },
  { text: "❤️ JavaScript", skipRun: true, keepCurrent: true, typeResult: true }
];
window.INTRO.currentSlide = 0;

// ----------------------------------------------------------------

window.COERCION = [
  { text: '"foo" == "foo"' },
  { text: "10 == 10" },
  { text: "{} == {}" },
  { text: "[] == []" },
  { text: "[] == ![]" },
  { text: "false == 0" },
  { text: 'false == "0"' },
  { text: '0 == "0"' },
  { text: '[] == ""' },
  { text: '0 == ""' },
  { text: "null == undefined" },
  { text: "null === undefined" }
];
window.COERCION.currentSlide = 0;

// ----------------------------------------------------------------

window.NOTANUMBER = [
  { text: "0 / 0" },
  { text: "typeof NaN" },
  { text: "NaN == NaN" },
  { text: "NaN === NaN" },
  { text: "Object.is(NaN, NaN)" },
  { text: "('b' + 'a' + + 'a' + 'a').toLowerCase()", style: "font-size:0.5em; line-height: 1.3em;" },
  { text: "typeof null" },
  { text: "typeof (() => {})" },
  { text: "typeof class X {}" },
  ...accent
];
window.NOTANUMBER.currentSlide = 0;

// ----------------------------------------------------------------

window.ARITMETIC = [
  { text: "0.1 + 0.2" },
  { text: '"5" + 3' },
  { text: '"5" - 3', keepCurrent: true },
  { text: "038 + 1" },
  { text: "038 - 037", keepCurrent: true },
  { text: "(42).toFixed(2)" },
  {
    text: "42.toFixed(2)",
    result: "SyntaxError: Invalid or unexpected token",
    dontFormatString: true,
    styleResult: "font-size:0.5em; line-height: 1.3em; color: #ff9292;",
    typeResult: true
  },
  { text: "42.55.toFixed(2)" },
  { text: "42..toFixed(2)" },
  { text: "[1, 2, 3] + [4, 5, 6]" },
  { text: "Math.max() > Math.min()", result: false, style: "font-size: 0.8em" },
  { text: "3 > 2 > 1", result: false, style: "font-size: 0.8em" },
  { text: "{} + []", result: "0", dontFormatString: true },
  {
    text: "%(object or block)% + []",
    style: "font-size:0.7em; line-height: 1.3em;",
    skipRun: true,
    keepCurrent: true,
    dontFormatString: true
  },
  {
    text: "%{};% + []",
    skipRun: true,
    keepCurrent: true,
    dontFormatString: true
  },
  { text: "({}) + []" },
  { text: "null + 1" },
  { text: "null * 5" },
  { text: '+"75"' },
  { text: "+[]" },
  { text: "+!![]" },
  { text: "+{}" },
  { text: "true + true + true" }
];
window.ARITMETIC.currentSlide = 0;

// ----------------------------------------------------------------

window.CONSTRUCTORS = [
  { text: "String(75)" },
  { text: "Boolean([])" },
  { text: "Boolean({})" },
  { text: 'Boolean("")' },
  { text: 'Number("75")' },
  { text: "Number([])" },
  { text: "Number([99])" },
  { text: "Number([1,2])" },
  { text: "@new@ Boolean(false)", result: "{}", dontFormatString: true },
  {
    text: "Boolean(@new@ Boolean(false))",
    result: "true",
    dontFormatString: true,
    style: "font-size:0.7em; line-height: 1.3em;"
  },
  {
    text: "if(@new@ Boolean(false)) console.log('Indeed')",
    result: "Indeed",
    style: "font-size:0.5em; line-height: 1.3em;"
  },
  { text: "@new@ Number(1)", result: "{}", dontFormatString: true },
  {
    text: "@new@ Number(1) + @new@ Number(1)",
    style: "font-size:0.6em; line-height: 1.4em;",
    result: 2,
    keepCurrent: true
  },
  { text: "@const@ %x% = @new@ Number(1)", style: "font-size:0.7em; line-height: 1.3em;", skipRun: true },
  { text: "x.valueOf()", style: "font-size:0.7em; line-height: 1.3em;", result: 1, keepCurrent: true },
  {
    text: "Number.@prototype@.valueOf = () => {\n\t\t@return@ 1.5\n\t}",
    style: "font-size:0.6em; line-height: 1.4em;",
    skipRun: true,
    noCursor: true
  },
  { text: "@const@ %x% = new Number(1)", style: "font-size:0.7em; line-height: 1.3em;", skipRun: true },
  {
    text: "@const@ %y% = new Number(1)",
    style: "font-size:0.7em; line-height: 1.3em;",
    skipRun: true,
    keepCurrent: true
  },
  { text: "x + y", result: 3, style: "font-size:0.7em; line-height: 1.3em;", keepCurrent: true },
  {
    text: '@"foobar"@ %instanceof% String',
    style: "font-size:0.6em; line-height: 1.3em;",
    result: "false",
    dontFormatString: true
  },
  {
    text: "5 %instanceof% Number",
    style: "font-size:0.6em; line-height: 1.3em;",
    result: "false",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: 'String(@"foobar"@) %instanceof% String',
    style: "font-size:0.6em; line-height: 1.3em;",
    result: "false",
    dontFormatString: true
  },
  {
    text: "%const% s = %new% String(@'foobar'@)\n\tconsole.log(s %instanceof% String)",
    style: "font-size:0.6em; line-height: 1.3em;",
    result: "true",
    writingSpeed: 30,
    dontFormatString: true
  },
  ...accent
];
window.CONSTRUCTORS.currentSlide = 0;

// ----------------------------------------------------------------

window.EMOJIS = [
  { text: '"😎" > "😀"' },
  { text: '"🍏" > "🍎"' },
  { text: '"🍕".toUpperCase()' },
  { text: '"🌮🌯🍔".includes("🍕")', result: false, style: "font-size: 0.72em" },
  { text: '"4️⃣".length' },
  { text: '"🔢".length' },
  { text: "String.fromCodePoint(0x1f4a9)", result: "💩", style: "font-size:0.6em; line-height: 1.4em;" },
  { text: '"💩".codePointAt(0)', result: "128169", style: "font-size:0.6em; line-height: 1.4em;", keepCurrent: true },
  { text: "addEmoji('👶🏻', '🍸')" },
  { text: "addEmoji('🐘', '🍸')" },
  { text: "addEmoji('💩', '💩')" }
];
window.EMOJIS.currentSlide = 0;

// ----------------------------------------------------------------

window.APIS = [
  { text: "[1,2,3,15,30,7,5,45,60].sort()", style: "font-size:0.7em; line-height: 1.3em;" },
  { text: "const @re@ = new RegExp(%'Foo B'%, %'gi'%)", style: "font-size:0.5em; line-height: 1.5em;", skipRun: true },
  {
    text: "re.test(%'Foo Bar'%)",
    style: "font-size:0.5em; line-height: 1.5em;",
    result: true,
    keepCurrent: true
  },
  {
    text: "re.test(%'Foo Bar'%)",
    style: "font-size:0.5em; line-height: 1.5em;",
    result: "false",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "re.test(%'Foo Bar'%)",
    style: "font-size:0.5em; line-height: 1.5em;",
    result: true,
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "re.lastIndex",
    style: "font-size:0.5em; line-height: 1.5em;",
    result: 5,
    keepCurrent: true
  },
  {
    text: "re.test(%'Foo Bar'%)",
    style: "font-size:0.5em; line-height: 1.5em;",
    result: "false",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "re.lastIndex",
    style: "font-size:0.5em; line-height: 1.5em;",
    result: "0",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "document.all",
    style: "font-size:0.7em; line-height: 1.5em;"
  },
  {
    text: "document.all[0]",
    style: "font-size:0.7em; line-height: 1.5em;",
    keepCurrent: true
  },
  {
    text: "typeof document.all",
    style: "font-size:0.7em; line-height: 1.5em;",
    keepCurrent: true
  },
  {
    text: "const @obj@ = {}; @obj@[0] = false",
    style: "font-size:0.45em; line-height: 1.5em;",
    skipRun: true
  },
  {
    text: "console.log(@obj@[0] ? %'A'% : %'B'%)",
    style: "font-size:0.45em; line-height: 1.5em;",
    keepCurrent: true,
    result: "B"
  },
  {
    text: "localStorage[0] = false",
    style: "font-size:0.45em; line-height: 1.5em;",
    keepCurrent: true,
    skipRun: true
  },
  {
    text: "console.log(localStorage[0] ? %'A'% : %'B'%)",
    style: "font-size:0.45em; line-height: 1.5em;",
    keepCurrent: true,
    result: "A"
  },
  {
    text: "console.log(localStorage[0])",
    style: "font-size:0.45em; line-height: 1.5em;",
    keepCurrent: true,
    result: "false"
  },
  ...accent,
  {
    text: "Array(2)",
    result: "[empty × 2]",
    dontFormatString: true
  },
  {
    text: "Array(2)[0]",
    keepCurrent: true,
    dontFormatString: true,
    result: "undefined"
  },
  {
    text: "Array(undefined, undefined).%forEach%(console.log)",
    style: "font-size:0.45em; line-height: 1.5em;",
    result: "(2) undefined",
    dontFormatString: true
  },
  {
    text: "Array(2).%forEach%(console.log)",
    style: "font-size:0.45em; line-height: 1.5em;",
    result: "",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "Array(2).%map%(() => 'a')",
    style: "font-size:0.45em; line-height: 1.5em;",
    result: "[empty × 2]",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "Array(2).%fill()%.%map%(() => 'a')",
    style: "font-size:0.45em; line-height: 1.5em;",
    result: "['a', 'a']",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "Array.%from%({ length: 2 }).%map%(() => 'a')",
    style: "font-size:0.45em; line-height: 1.5em;",
    result: "['a', 'a']",
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: '(%function% hey() {\n\tconsole.%log%(arguments);\n})(@"krasimir"@, 41)',
    result: '["krasimir", 41]',
    style: "font-size:0.7em; line-height: 1.3em;",
    noCursor: true,
    dontFormatString: true
  },
  {
    text: '(%function% hey(name, age) {\n\tname = "foobar"\n\tconsole.%log%(arguments);\n})(@"krasimir"@, 41)',
    result: '["foobar", 41]',
    style: "font-size:0.7em; line-height: 1.3em;",
    noCursor: true,
    dontFormatString: true
  }
];
window.APIS.currentSlide = 0;

// ----------------------------------------------------------------

window.MUSIC = [
  {
    text: "▶︎•၊၊||၊|။|||||။၊|။•",
    skipRun: true
  },
  {
    text: `s("bd sd")`,
    type: "strudel",
    style: "font-size:0.4em; line-height: 1.6em;",
    phase: 0,
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    styleResult: "display: none;"
  },
  {
    text: `s("bd sd [~ bd] sd").fast(8)`,
    style: "font-size:0.4em; line-height: 1.6em;",
    type: "strudel",
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    phase: 1,
    keepCurrent: true,
    styleResult: "display: none;"
  },
  {
    text: `note("<[c5] [b4] [b4]>").delay(.5)`,
    style: "font-size:0.4em; line-height: 1.6em;",
    type: "strudel",
    phase: 2,
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    keepCurrent: true,
    styleResult: "display: none;"
  },
  {
    text: `s.stop(),note.fast(2)`,
    style: "font-size:0.4em; line-height: 1.6em;",
    type: "strudel",
    keepCurrent: true,
    styleResult: "display: none;",
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    phase: 3
  },
  {
    text: `note("<[c5, e5, a5]!8 [b4, e5, a5]!3 [b4, e5, g5]!5>")`,
    style: "font-size:0.4em; line-height: 1.6em;",
    type: "strudel",
    styleResult: "display: none;",
    keepCurrent: true,
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    phase: 4
  },
  {
    text: `note("<[c5 - b4] c5 - b4 c5 c6>").sound("vibraphone")`,
    style: "font-size:0.4em; line-height: 1.6em;",
    type: "strudel",
    phase: 5,
    styleResult: "display: none;",
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    keepCurrent: true
  },
  {
    text: `s("bd [sd bd@2] bd sd, hh oh hh!6").dec(.3)`,
    style: "font-size:0.4em; line-height: 1.6em;",
    type: "strudel",
    phase: 6,
    styleResult: "display: none;",
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    keepCurrent: true
  },
  {
    text: `stop()`,
    type: "strudel",
    style: "font-size:0.4em; line-height: 1.6em;",
    phase: 999,
    styleResult: "display: none;",
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    keepCurrent: true
  },
  {
    text: `https://strudel.cc/`,
    type: "strudel",
    style: "font-size:0.4em; line-height: 1.6em;",
    phase: 999,
    styleResult: "display: none;",
    writingSpeed: 100,
    writingSpeedRandomness: 150,
    keepCurrent: true
  }
];
window.MUSIC.currentSlide = 0;

// ----------------------------------------------------------------

window.JSFUCK = [
  {
    text: "()+[]!",
    skipRun: true,
    style: "font-size:1.5em; line-height: 1.4em;"
  },
  {
    text: "+[]",
    style: "font-size:0.7em; line-height: 1.4em;"
  },
  {
    text: "+!+[]",
    style: "font-size:0.7em; line-height: 1.4em;",
    keepCurrent: true
  },
  {
    text: "+!+[] + +!+[]",
    style: "font-size:0.7em; line-height: 1.4em;",
    keepCurrent: true
  },
  {
    text: "+!+[] + +!+[] + +!+[]",
    style: "font-size:0.7em; line-height: 1.4em;",
    keepCurrent: true
  },
  {
    text: "![]",
    style: "font-size:0.7em; line-height: 1.4em;"
  },
  {
    text: "!![]",
    style: "font-size:0.7em; line-height: 1.4em;",
    keepCurrent: true
  },
  {
    text: "[][[]]",
    style: "font-size:0.7em; line-height: 1.4em;",
    result: "undefined",
    keepCurrent: true
  },
  {
    text: "![] + []",
    style: "font-size:0.7em; line-height: 1.4em;",
    result: '"false"',
    dontFormatString: true
  },
  {
    text: "!![] + []",
    style: "font-size:0.7em; line-height: 1.4em;",
    result: '"true"',
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: "[][[]] + []",
    style: "font-size:0.7em; line-height: 1.4em;",
    result: '"undefined"',
    dontFormatString: true,
    keepCurrent: true
  },
  {
    text: '(![] + [])[+!+[]] → @"false"[@%1%@]@',
    style: "font-size:0.6em; line-height: 1.4em;",
    result: "a"
  },
  {
    text: '([][[]] + [])[+[]] → @"undefined"[@%0%@]@',
    style: "font-size:0.6em; line-height: 1.4em;",
    keepCurrent: true,
    result: "u"
  },
  {
    text: '(false)[3] → @"fal@%s%@e"@',
    style: "font-size:0.5em; line-height: 1.4em;",
    result: "s"
  },
  {
    text: '("a"["at"]+[])[6] → @"functi@%o%@n at() { ..."@',
    style: "font-size:0.5em; line-height: 1.4em;",
    result: "o",
    keepCurrent: true
  },
  {
    text: '(true+"")[1] → @"t@%r%@ue"@',
    style: "font-size:0.5em; line-height: 1.4em;",
    result: "r",
    keepCurrent: true
  },
  {
    text: '(true+"")[0] → @"@%t%@rue"@',
    style: "font-size:0.5em; line-height: 1.4em;",
    result: "t",
    keepCurrent: true
  },
  {
    text: 'alert("I ❤️ JavaScript")',
    style: "font-size:0.7em; line-height: 1.4em;",
    skipRun: true
  },
  {
    text: "[][(![]+[])[+!+[]]+(!![]+[])[+[]]][([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]((!![]+[])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+([][[]]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+!+[]]+(+[![]]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+!+[]]]+(!![]+[])[!+[]+!+[]+!+[]]+(+(!+[]+!+[]+!+[]+[+!+[]]))[(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([]+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]][([][[]]+[])[+!+[]]+(![]+[])[+!+[]]+((+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]+[])[+!+[]+[+!+[]]]+(!![]+[])[!+[]+!+[]+!+[]]]](!+[]+!+[]+!+[]+[!+[]+!+[]])+(![]+[])[+!+[]]+(![]+[])[!+[]+!+[]])()([][(![]+[])[+!+[]]+(!![]+[])[+[]]][([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]((!![]+[])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+([][[]]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+!+[]]+([]+[])[(![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(!![]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(![]+[])[!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]()[+!+[]+[!+[]+!+[]]]+((![]+[])[+!+[]]+(![]+[])[!+[]+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+!+[]]+(!![]+[])[+[]]+[+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]+!+[]+!+[]]+(!![]+[])[+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]]+[+[]]+(!![]+[])[+[]]+[!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]]+(!![]+[])[+[]]+[+!+[]]+[+!+[]]+[+!+[]]+(!![]+[])[+[]]+[!+[]+!+[]+!+[]+!+[]]+[+[]]+(!![]+[])[+[]]+([][[]]+[])[+[]]+[!+[]+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]+!+[]+!+[]]+(!![]+[])[+[]]+([][[]]+[])[+[]]+(![]+[])[+[]]+(!![]+[])[!+[]+!+[]+!+[]]+[+[]]+(![]+[])[+[]]+(!![]+[])[+[]]+[!+[]+!+[]+!+[]+!+[]]+[+[]]+(!![]+[])[+[]]+[+!+[]]+[+!+[]]+[!+[]+!+[]]+(![]+[])[+!+[]]+(!![]+[])[+[]]+[+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+(![]+[])[+!+[]]+(!![]+[])[+[]]+[+!+[]]+[!+[]+!+[]]+[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+[+!+[]]+[!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]+!+[]]+(!![]+[])[+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]+[+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+[+[]]+(!![]+[])[+[]]+[+!+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]+!+[]+!+[]]+(!![]+[])[+[]]+[!+[]+!+[]+!+[]+!+[]]+[!+[]+!+[]]+(!![]+[])[+[]]+[!+[]+!+[]+!+[]+!+[]+!+[]]+[+!+[]])[(![]+[])[!+[]+!+[]+!+[]]+(+(!+[]+!+[]+[+!+[]]+[+!+[]]))[(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([]+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]][([][[]]+[])[+!+[]]+(![]+[])[+!+[]]+((+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]+[])[+!+[]+[+!+[]]]+(!![]+[])[!+[]+!+[]+!+[]]]](!+[]+!+[]+!+[]+[+!+[]])[+!+[]]+(![]+[])[!+[]+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]]((!![]+[])[+[]])[([][(!![]+[])[!+[]+!+[]+!+[]]+([][[]]+[])[+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]]()+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([![]]+[][[]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]](([][(![]+[])[+!+[]]+(!![]+[])[+[]]][([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]((!![]+[])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+([][[]]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+!+[]]+(![]+[+[]])[([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]+(![]+[])[+!+[]]+(![]+[])[!+[]+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]]()[+!+[]+[+[]]]+![]+(![]+[+[]])[([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]+(![]+[])[+!+[]]+(![]+[])[!+[]+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]]()[+!+[]+[+[]]])()[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]((![]+[+[]])[([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]+(![]+[])[+!+[]]+(![]+[])[!+[]+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]]()[+!+[]+[+[]]])+[])[+!+[]])+([]+[])[(![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(!![]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(![]+[])[!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]()[+!+[]+[!+[]+!+[]]])())",
    style: "font-size:0.15em; line-height: 1.4em;",
    writingSpeed: -1
  },
  {
    text: "https://jsfuck.com/",
    style: "font-size:0.7em; line-height: 1.4em;",
    skipRun: true
  }
];
window.JSFUCK.currentSlide = 0;

// ----------------------------------------------------------------

window.FISH = [
  {
    text: 'location.hash = "hey"',
    style: "font-size: 0.8em",
    skipRun: true
  }
];
window.FISH.currentSlide = 0;

window.SECURITY = [
  {
    text: "eval(@\"console.log('Hacked!')\"@)",
    style: "font-size: 0.6em",
    skipRun: true
  },
  {
    text: "(eval)(@\"console.log('Hacked!')\"@)",
    style: "font-size: 0.6em",
    skipRun: true,
    keepCurrent: true
  },
  {
    text: "new %Function%(@\"console.log('hacked')\"@)()",
    style: "font-size: 0.5em",
    skipRun: true
  },
  {
    text: "%typeof% ({}).constructor",
    style: "font-size: 0.5em; line-height: 1.4em;",
    result: "function"
  },
  {
    text: "%typeof% ({}).constructor.constructor",
    style: "font-size: 0.5em; line-height: 1.4em;",
    keepCurrent: true,
    result: "function"
  },
  {
    text: "({}).constructor.constructor(\n\t@'let a=10,b=4; return a+b;'@\n)()",
    style: "font-size: 0.5em; line-height: 1.4em;",
    keepCurrent: true,
    result: "14",
    dontFormatString: true,
    noCursor: true
  },
  {
    text: "setTimeout(@\"console.log('hacked')\"@, 0)",
    style: "font-size: 0.5em",
    skipRun: true
  },
  {
    text: "document.body.%appendChild%(\n\t(s = document.%createElement%(@'script'@),\n\ts.textContent=@\"console.log('hacked')\"@,\n\ts)\n)",
    style: "font-size: 0.5em; line-height: 1.4em;",
    skipRun: true,
    writingSpeed: 12,
    noCursor: true
  },
  {
    text: "document.body.appendChild((s = document[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(![]+[])[+!+[]]+(!![]+[])[+[]]+(!![]+[])[!+[]+!+[]+!+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]][([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]((!![]+[])[+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+([][[]]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+!+[]]+(![]+[+[]])[([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]+(![]+[])[+!+[]]+(![]+[])[!+[]+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]]()[+!+[]+[+[]]]+![]+(![]+[+[]])[([![]]+[][[]])[+!+[]+[+[]]]+(!![]+[])[+[]]+(![]+[])[+!+[]]+(![]+[])[!+[]+!+[]]+([![]]+[][[]])[+!+[]+[+[]]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(![]+[])[!+[]+!+[]+!+[]]]()[+!+[]+[+[]]])()[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]+[])[+!+[]+[!+[]+!+[]]]+(![]+[])[!+[]+!+[]]+(!![]+[])[!+[]+!+[]+!+[]]+((+[])[([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+([][[]]+[])[+!+[]]+(![]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[])[+!+[]]+([][[]]+[])[+[]]+([][(![]+[])[+!+[]]+(!![]+[])[+[]]]+[])[!+[]+!+[]+!+[]]+(!![]+[])[+[]]+(!![]+[][(![]+[])[+!+[]]+(!![]+[])[+[]]])[+!+[]+[+[]]]+(!![]+[])[+!+[]]]+[])[+!+[]+[+!+[]]]+(!![]+[])[!+[]+!+[]+!+[]]+([][[]]+[])[+!+[]]+(!![]+[])[+[]]]('script'),s.textContent=\"console.log('hacked')\",s))",
    style: "font-size: 0.2em; line-height: 1.4em;",
    skipRun: true,
    noCursor: true,
    writingSpeed: -1
  },
  {
    text: '<img src=@"x"@ onerror=@"console.log(\'hacked\')"@ />',
    style: "font-size: 0.4em",
    skipRun: true
  }
];
window.SECURITY.currentSlide = 0;

// ----------------------------------------------------------------

window.ACCENT = [
  ...accent
]
window.ACCENT.currentSlide = 0;

// ----------------------------------------------------------------

window.SEMICOLONS_COMMA = [
  {
    text: "%function% myFunction() {\n\t\t%return% \n\t\t{\n\t\t\tid: 42\n\t\t}\n\t}",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 1,
    skipRun: true
  },
  {
    text: "%function% myFunction() {\n\t\t%return%@;@ \n\t\t{ id: 42 }\n\t}",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 1,
    result: "undefined",
    noCursor: true
  },
  {
    text: "%const% x = 5\n\t(%function%() {\n\t\tconsole.log(@'Called!'@);\n\t})()",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 1,
    skipRun: true
  },
  {
    text: "%const% x = 5(%function%() {\n\t\tconsole.log(@'Called!'@);\n\t})()",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 1,
    result: "Uncaught TypeError: 5 is not a function",
    styleResult: "font-size:0.5em; line-height: 1.3em; color: #ff9292;",
    noCursor: true
  },
  {
    text: "%let% result = 2\n\t[1, 2, 3].%forEach%(console.log)",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 1,
    skipRun: true
  },
  {
    text: "%let% result = 2[1, 2, 3].%forEach%(\nconsole.log)",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 1,
    result: "Uncaught TypeError: Cannot read properties of undefined (reading 'forEach')",
    styleResult: "font-size:0.6em; line-height: 1.3em; color: #ff9292;",
    noCursor: true
  },
  {
    text: "%let% a = 1;\n\t%let% b = 5;\n\t%let% result = (a++@,@ b * 2);\n\tconsole.log(a, result);",
    style: "font-size:0.6em; line-height: 1.4em;",
    writingSpeed: 10,
    result: "2 10"
  },
  {
    text: "%const% colors = ['red', 'green', 'blue', 'yellow'];\n\tcolors[0, 1, 0, 2, 3]",
    style: "font-size:0.4em; line-height: 1.4em;",
    writingSpeed: 10,
    result: "yellow"
  }
];
window.SEMICOLONS_COMMA.currentSlide = 0;