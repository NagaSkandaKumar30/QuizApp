export const questionBank = {

  
  HTML: [
    { question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Tool Multi Language","None"],
      answer: "Hyper Text Markup Language" },

    { question: "Difference between HTML and XHTML?",
      options: ["XHTML is stricter with proper closing tags","HTML is stricter","Both same","XHTML is backend"],
      answer: "XHTML is stricter with proper closing tags" },

    { question: "What is semantic HTML?",
      options: ["Meaningful tags like <article>","Using div everywhere","Inline styling","JavaScript tags"],
      answer: "Meaningful tags like <article>" },

    { question: "Block vs Inline elements difference?",
      options: ["Block takes full width, inline does not","Inline takes full width","Both same","Block cannot contain inline"],
      answer: "Block takes full width, inline does not" },

    { question: "Purpose of alt attribute in img?",
      options: ["Accessibility & SEO","Styling","Animation","Database link"],
      answer: "Accessibility & SEO" },

    { question: "Difference between id and class?",
      options: ["id unique, class reusable","Both unique","Class unique","id reusable"],
      answer: "id unique, class reusable" },

    { question: "Which tag creates table row?",
      options: ["<tr>","<td>","<th>","<table>"],
      answer: "<tr>" },

    { question: "Meta tag is used for?",
      options: ["SEO & page info","Styling","Backend","Images"],
      answer: "SEO & page info" },

    { question: "HTML5 introduced?",
      options: ["Audio & Video tags","Only div","Only CSS","None"],
      answer: "Audio & Video tags" },

    { question: "Form method GET vs POST?",
      options: ["GET visible in URL","POST visible in URL","Both same","GET secure"],
      answer: "GET visible in URL" },

    
    { question: "What is iframe?", options:["Embed another page","Create form","Add style","Loop"], answer:"Embed another page"},
    { question: "Required attribute in form?", options:["Validation","Styling","Routing","None"], answer:"Validation"},
    { question: "Strong vs b tag?", options:["strong semantic, b visual","Both same","b semantic","None"], answer:"strong semantic, b visual"},
    { question: "HTML is?", options:["Markup language","Programming language","Database","OS"], answer:"Markup language"},
    { question: "Which tag for list?", options:["<ul>","<img>","<div>","<p>"], answer:"<ul>"},
    { question: "Canvas used for?", options:["Graphics","Database","Routing","SEO"], answer:"Graphics"},
    { question: "Doctype purpose?", options:["Define HTML version","Add CSS","Add JS","None"], answer:"Define HTML version"},
    { question: "Placeholder attribute?", options:["Hint text","Style","Loop","API"], answer:"Hint text"},
    { question: "Disabled attribute?", options:["Disable input","Delete input","Hide page","Reload"], answer:"Disable input"},
    { question: "Header tag purpose?", options:["Top section","Image","Button","List"], answer:"Top section"}
  ],

  CSS: [
    { question:"Margin vs Padding?",
      options:["Margin outside, padding inside","Padding outside","Both same","None"],
      answer:"Margin outside, padding inside" },

    { question:"Flexbox vs Grid?",
      options:["Flex 1D, Grid 2D","Grid 1D","Both same","None"],
      answer:"Flex 1D, Grid 2D" },

    { question:"Position absolute vs relative?",
      options:["Absolute relative to nearest positioned parent","Both same","Relative fixed","None"],
      answer:"Absolute relative to nearest positioned parent" },

    { question:"z-index works on?",
      options:["Positioned elements","All elements","Inline only","None"],
      answer:"Positioned elements" },

    { question:"Box-sizing border-box?",
      options:["Includes padding & border in width","Excludes border","Adds margin","None"],
      answer:"Includes padding & border in width" },

    { question:"Display none vs visibility hidden?",
      options:["None removes space","Hidden removes space","Both remove","None"],
      answer:"None removes space" },

    { question:"CSS specificity highest?",
      options:["Inline style","Class","Element","Universal"],
      answer:"Inline style" },

    { question:"Media queries used for?",
      options:["Responsive design","Animation","Database","None"],
      answer:"Responsive design" },

    { question:"Transition vs Animation?",
      options:["Transition single change, animation multiple steps","Both same","Animation one step","None"],
      answer:"Transition single change, animation multiple steps" },

    { question:"Overflow hidden?",
      options:["Hide extra content","Scroll","Wrap text","None"],
      answer:"Hide extra content" },

    { question:"Rem vs Em?", options:["Rem root, em parent","Both same","Em root","None"], answer:"Rem root, em parent"},
    { question:"Float used for?", options:["Layout positioning","Animation","SEO","None"], answer:"Layout positioning"},
    { question:"Hover selector?", options:[":hover",".hover","hover()","None"], answer:":hover"},
    { question:"CSS stands for?", options:["Cascading Style Sheets","Color Style Sheet","Computer Sheet","None"], answer:"Cascading Style Sheets"},
    { question:"vh unit?", options:["Viewport height","Viewport width","Pixel","None"], answer:"Viewport height"},
    { question:"Pseudo element example?", options:["::before",".before","before()","None"], answer:"::before"},
    { question:"Important rule?", options:["!important","@important","#important","None"], answer:"!important"},
    { question:"Border radius?", options:["Rounded corners","Shadow","Spacing","None"], answer:"Rounded corners"},
    { question:"Opacity 0 means?", options:["Invisible","Visible","Half","None"], answer:"Invisible"},
    { question:"Flex justify-content center?", options:["Horizontal center","Vertical center","Both","None"], answer:"Horizontal center"}
  ],

  JavaScript: [
    { question:"var vs let vs const?",
      options:["var function scoped","All same","const function","None"],
      answer:"var function scoped" },

    { question:"== vs ===?",
      options:["=== checks type","== checks type","Both same","None"],
      answer:"=== checks type" },

    { question:"What is closure?",
      options:["Function remembers outer scope","Loop","Array","None"],
      answer:"Function remembers outer scope" },

    { question:"map vs forEach?",
      options:["map returns array","forEach returns array","Both return","None"],
      answer:"map returns array" },

    { question:"Promise states?",
      options:["Pending fulfilled rejected","Start stop","True false","None"],
      answer:"Pending fulfilled rejected" },

    { question:"Arrow function difference?",
      options:["No own this","Has own this","Same","None"],
      answer:"No own this" },

    { question:"Hoisting means?",
      options:["Variable lifted to top","Looping","Styling","None"],
      answer:"Variable lifted to top" },

    { question:"Event bubbling?",
      options:["Child to parent","Parent to child","None","Loop"],
      answer:"Child to parent" },

    { question:"LocalStorage stores?",
      options:["Data in browser","Database","API","None"],
      answer:"Data in browser" },

    { question:"JSON parse used for?",
      options:["Convert string to object","Object to string","Loop","None"],
      answer:"Convert string to object" },

    // 10 more
    { question:"Spread operator?", options:["...","***","###","None"], answer:"..."},
    { question:"Destructuring used for?", options:["Extract values","Delete values","Loop","None"], answer:"Extract values"},
    { question:"Array filter returns?", options:["Filtered array","Boolean","Number","None"], answer:"Filtered array"},
    { question:"NaN means?", options:["Not a Number","Null","Zero","None"], answer:"Not a Number"},
    { question:"setTimeout purpose?", options:["Delay execution","Loop","Store data","None"], answer:"Delay execution"},
    { question:"Typeof null?", options:["object","null","undefined","None"], answer:"object"},
    { question:"Strict mode?", options:["Enforces stricter parsing","Styling","Loop","None"], answer:"Enforces stricter parsing"},
    { question:"Async await used for?", options:["Handle async code","Loop","Styling","None"], answer:"Handle async code"},
    { question:"Rest parameter?", options:["Collect remaining args","Delete args","None","Loop"], answer:"Collect remaining args"},
    { question:"Closure useful for?", options:["Data privacy","Styling","Routing","None"], answer:"Data privacy"}
  ],

  React: [
    { question:"React is?",
      options:["UI library","Backend","Database","None"],
      answer:"UI library" },

    { question:"Functional vs Class?",
      options:["Hooks vs Lifecycle","Same","Class faster","None"],
      answer:"Hooks vs Lifecycle" },

    { question:"Virtual DOM?",
      options:["Lightweight copy of DOM","Real DOM","Database","None"],
      answer:"Lightweight copy of DOM" },

    { question:"useState used for?",
      options:["Manage state","API call","Routing","None"],
      answer:"Manage state" },

    { question:"useEffect purpose?",
      options:["Side effects","State","UI","None"],
      answer:"Side effects" },

    { question:"Props vs State?",
      options:["Props external, state internal","Same","State external","None"],
      answer:"Props external, state internal" },

    { question:"Key in list?",
      options:["Unique identification","Style","Loop","None"],
      answer:"Unique identification" },

    { question:"Controlled component?",
      options:["Managed by React state","DOM managed","None","Loop"],
      answer:"Managed by React state" },

    { question:"useRef used for?",
      options:["Access DOM","State","Routing","None"],
      answer:"Access DOM" },

    { question:"Context API?",
      options:["Global state","Database","Routing","None"],
      answer:"Global state" },

    
    { question:"React Router used for?", options:["Navigation","Styling","Loop","None"], answer:"Navigation"},
    { question:"Fragment used for?", options:["Avoid extra div","Add div","Loop","None"], answer:"Avoid extra div"},
    { question:"Memo used for?", options:["Performance optimization","Styling","Routing","None"], answer:"Performance optimization"},
    { question:"StrictMode?", options:["Highlight issues","Styling","Loop","None"], answer:"Highlight issues"},
    { question:"useCallback?", options:["Memoize function","State","None","Loop"], answer:"Memoize function"},
    { question:"JSX is?", options:["Syntax extension","Database","Language","None"], answer:"Syntax extension"},
    { question:"Re-render occurs when?", options:["State changes","CSS changes","None","Loop"], answer:"State changes"},
    { question:"Hooks rule?", options:["Only call at top level","Inside loop","Anywhere","None"], answer:"Only call at top level"},
    { question:"React is declarative means?", options:["Describe UI","Manual DOM","None","Loop"], answer:"Describe UI"},
    { question:"useMemo?", options:["Memoize value","State","Routing","None"], answer:"Memoize value"}
  ]
};