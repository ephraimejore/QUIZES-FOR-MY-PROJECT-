// Complete Question Bank - 150 Questions
const questionBank = [
    // HTML BASICS (Questions 1-30)
    {
        question: "Which HTML element creates a hyperlink?",
        choices: ["<link>", "<href>", "<a>", "<nav>"],
        answer: 2,
        explanation: "The <a> element creates hyperlinks. The href attribute specifies the link destination.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct syntax for creating a line break in HTML?",
        choices: ["<br>", "<break>", "<line>", "<lb>"],
        answer: 0,
        explanation: "The <br> tag creates a single line break. It is a self-closing tag.",
        difficulty: "Easy"
    },
    {
        question: "Which attribute specifies an alternate text for an image if the image cannot be displayed?",
        choices: ["title", "alt", "description", "text"],
        answer: 1,
        explanation: "The 'alt' attribute provides alternative text for images, important for accessibility and SEO.",
        difficulty: "Easy"
    },
    {
        question: "What does HTML stand for?",
        choices: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        answer: 0,
        explanation: "HTML stands for HyperText Markup Language, the standard markup language for creating web pages.",
        difficulty: "Easy"
    },
    {
        question: "Which tag is used to define an HTML document's title?",
        choices: ["<head>", "<title>", "<header>", "<name>"],
        answer: 1,
        explanation: "The <title> tag defines the title of an HTML document, displayed in the browser tab and search results.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct way to link a CSS file in HTML?",
        choices: ["<link rel='stylesheet' href='style.css'>", "<css src='style.css'>", "<stylesheet href='style.css'>", "<style src='style.css'>"],
        answer: 0,
        explanation: "The <link> tag with rel='stylesheet' attribute is used to link external CSS files to HTML documents.",
        difficulty: "Easy"
    },
    {
        question: "Which HTML element is used to define important text?",
        choices: ["<i>", "<strong>", "<b>", "<important>"],
        answer: 1,
        explanation: "The <strong> tag defines important text with semantic meaning. <b> is for bold text without semantic importance.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct HTML element for the largest heading?",
        choices: ["<heading>", "<h6>", "<h1>", "<head>"],
        answer: 2,
        explanation: "<h1> defines the most important heading, <h2> through <h6> define progressively smaller headings.",
        difficulty: "Easy"
    },
    {
        question: "Which tag is used to define a paragraph?",
        choices: ["<p>", "<paragraph>", "<para>", "<pg>"],
        answer: 0,
        explanation: "The <p> tag defines a paragraph, automatically adding margins before and after the content.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct HTML for inserting an image?",
        choices: ["<image src='pic.jpg'>", "<img src='pic.jpg'>", "<pic src='pic.jpg'>", "<picture src='pic.jpg'>"],
        answer: 1,
        explanation: "The <img> tag is used to embed images. The 'src' attribute specifies the image URL.",
        difficulty: "Easy"
    },
    {
        question: "Which HTML element defines a footer for a document or section?",
        choices: ["<bottom>", "<footer>", "<section-footer>", "<end>"],
        answer: 1,
        explanation: "The <footer> semantic element defines a footer for content, typically containing copyright, links, or author info.",
        difficulty: "Medium"
    },
    {
        question: "What does DOCTYPE do?",
        choices: ["Declares HTML version", "Defines document type", "Indicates file type", "All of the above"],
        answer: 3,
        explanation: "DOCTYPE is a declaration that tells the browser which version of HTML the document uses.",
        difficulty: "Medium"
    },
    {
        question: "Which element is used for semantic navigation?",
        choices: ["<menu>", "<nav>", "<navigation>", "<link>"],
        answer: 1,
        explanation: "The <nav> element defines a section with navigation links. It's a semantic element for accessibility.",
        difficulty: "Medium"
    },
    {
        question: "What is the purpose of the <meta charset> tag?",
        choices: ["Define character encoding", "Set page title", "Link stylesheets", "Define viewport"],
        answer: 0,
        explanation: "The <meta charset> tag specifies the character encoding for the HTML document, usually UTF-8.",
        difficulty: "Medium"
    },
    {
        question: "Which HTML5 element is used to mark text with a yellow background?",
        choices: ["<mark>", "<highlight>", "<yellow>", "<span>"],
        answer: 0,
        explanation: "The <mark> element highlights or marks text with a yellow background, used for relevance.",
        difficulty: "Medium"
    },
    {
        question: "What does the 'required' attribute do in a form input?",
        choices: ["Makes input compulsory", "Sets default value", "Validates email", "Disables input"],
        answer: 0,
        explanation: "The 'required' attribute makes a form field mandatory - the form cannot be submitted without filling it.",
        difficulty: "Easy"
    },
    {
        question: "Which tag defines a section in a document?",
        choices: ["<div>", "<section>", "<article>", "<container>"],
        answer: 1,
        explanation: "The <section> element defines a thematic grouping of content, a semantic alternative to <div>.",
        difficulty: "Medium"
    },
    {
        question: "What is the correct HTML5 input type for email validation?",
        choices: ["<input type='mail'>", "<input type='email'>", "<input type='e-mail'>", "<input type='text' email>"],
        answer: 1,
        explanation: "The input type='email' provides built-in email validation and mobile-friendly keyboard.",
        difficulty: "Easy"
    },
    {
        question: "Which attribute defines additional information about an element?",
        choices: ["name", "class", "title", "id"],
        answer: 2,
        explanation: "The 'title' attribute provides additional information as a tooltip when hovering over an element.",
        difficulty: "Easy"
    },
    {
        question: "How do you create a comment in HTML?",
        choices: ["<!-- comment -->", "// comment", "/* comment */", "# comment"],
        answer: 0,
        explanation: "HTML comments use the syntax <!-- comment --> and are not displayed in the browser.",
        difficulty: "Easy"
    },
    {
        question: "Which element is used to define emphasized text?",
        choices: ["<em>", "<emphasis>", "<italic>", "<i>"],
        answer: 0,
        explanation: "<em> defines emphasized text with semantic meaning. <i> is for italic text without semantic importance.",
        difficulty: "Easy"
    },
    {
        question: "What is the purpose of the <article> element?",
        choices: ["Define main content", "Define independent content", "Define article title", "Define article author"],
        answer: 1,
        explanation: "<article> represents independent, self-contained content like blog posts or news articles.",
        difficulty: "Medium"
    },
    {
        question: "How do you make text subscript in HTML?",
        choices: ["<sub>", "<subscript>", "<script>", "<s>"],
        answer: 0,
        explanation: "The <sub> tag creates subscript text (below the baseline), used for chemical formulas or footnotes.",
        difficulty: "Easy"
    },
    {
        question: "Which tag is used to define preformatted text?",
        choices: ["<format>", "<pre>", "<text>", "<code>"],
        answer: 1,
        explanation: "<pre> defines preformatted text where spaces, tabs, and line breaks are preserved.",
        difficulty: "Medium"
    },
    {
        question: "What is the 'data' attribute used for?",
        choices: ["Store database info", "Store custom data", "Define data type", "Link to data file"],
        answer: 1,
        explanation: "The 'data-*' attribute stores custom data private to the page, accessible via JavaScript.",
        difficulty: "Medium"
    },
    {
        question: "How do you define the main content area of a page?",
        choices: ["<content>", "<main>", "<body>", "<container>"],
        answer: 1,
        explanation: "The <main> element represents the main content of a document, should be unique per page.",
        difficulty: "Medium"
    },
    {
        question: "Which tag is used to insert a horizontal rule?",
        choices: ["<rule>", "<hr>", "<line>", "<break>"],
        answer: 1,
        explanation: "<hr> creates a horizontal rule (line) to separate content sections.",
        difficulty: "Easy"
    },
    {
        question: "What is the purpose of the viewport meta tag?",
        choices: ["Set page width", "Enable responsive design", "Define colors", "Link CSS"],
        answer: 1,
        explanation: "The viewport meta tag controls layout on mobile browsers, essential for responsive design.",
        difficulty: "Medium"
    },
    {
        question: "How do you create a select dropdown in HTML?",
        choices: ["<dropdown>", "<select>", "<option>", "<list>"],
        answer: 1,
        explanation: "<select> creates a dropdown list. <option> tags define individual choices.",
        difficulty: "Easy"
    },
    {
        question: "What does the 'defer' attribute do in a script tag?",
        choices: ["Delay execution", "Execute after page loads", "Run in background", "Disable script"],
        answer: 1,
        explanation: "The 'defer' attribute causes the script to execute after the HTML document has been parsed.",
        difficulty: "Medium"
    },
    // CSS BASICS (Questions 31-60)
    {
        question: "What does CSS stand for?",
        choices: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Code Style Syntax"],
        answer: 1,
        explanation: "CSS stands for Cascading Style Sheets, used to style and layout web pages.",
        difficulty: "Easy"
    },
    {
        question: "How do you select an element by ID in CSS?",
        choices: [".id", "#id", "@id", "id"],
        answer: 1,
        explanation: "The hash symbol (#) is used to select an element by its ID attribute.",
        difficulty: "Easy"
    },
    {
        question: "How do you select all elements of a specific class in CSS?",
        choices: ["#class", ".class", "*class", ":class"],
        answer: 1,
        explanation: "The dot (.) is used to select elements by their class attribute.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct CSS syntax for changing text color?",
        choices: ["color: red", "text-color: red", "font-color: red", "text: red"],
        answer: 0,
        explanation: "The 'color' property in CSS changes the text color.",
        difficulty: "Easy"
    },
    {
        question: "Which CSS property changes the background color?",
        choices: ["bgcolor", "background-color", "bg-color", "backcolor"],
        answer: 1,
        explanation: "The 'background-color' property sets the background color of an element.",
        difficulty: "Easy"
    },
    {
        question: "How do you add a comment in CSS?",
        choices: ["// comment", "# comment", "<!-- comment -->", "/* comment */"],
        answer: 3,
        explanation: "CSS comments use /* */ syntax and can span multiple lines.",
        difficulty: "Easy"
    },
    {
        question: "What is the 'box model' in CSS?",
        choices: ["Design pattern", "Content + Padding + Border + Margin", "Background styling", "Font properties"],
        answer: 1,
        explanation: "The box model describes how every element consists of content, padding, border, and margin.",
        difficulty: "Medium"
    },
    {
        question: "Which property is used to add space inside an element?",
        choices: ["margin", "padding", "spacing", "gap"],
        answer: 1,
        explanation: "The 'padding' property adds space inside an element between content and border.",
        difficulty: "Easy"
    },
    {
        question: "Which property adds space outside an element?",
        choices: ["padding", "gap", "margin", "space"],
        answer: 2,
        explanation: "The 'margin' property adds space outside an element between border and neighboring elements.",
        difficulty: "Easy"
    },
    {
        question: "How do you make text bold in CSS?",
        choices: ["font-weight: bold", "text-bold: true", "bold: true", "text-weight: 900"],
        answer: 0,
        explanation: "The 'font-weight' property with value 'bold' makes text bold (equivalent to 700).",
        difficulty: "Easy"
    },
    {
        question: "Which CSS property controls text alignment?",
        choices: ["text-position", "text-align", "align", "position"],
        answer: 1,
        explanation: "The 'text-align' property aligns text: left, right, center, or justify.",
        difficulty: "Easy"
    },
    {
        question: "What is the default display property value for a div?",
        choices: ["inline", "block", "flex", "grid"],
        answer: 1,
        explanation: "By default, <div> elements have display: block, taking full width and creating line breaks.",
        difficulty: "Medium"
    },
    {
        question: "How do you select the first child of an element?",
        choices: ["element:first-child", "element:first", "element > first", "element[0]"],
        answer: 0,
        explanation: "The :first-child pseudo-selector selects the first child element.",
        difficulty: "Medium"
    },
    {
        question: "Which CSS property sets the font size?",
        choices: ["text-size", "font-size", "size", "text-height"],
        answer: 1,
        explanation: "The 'font-size' property sets the size of text in units like px, em, or rem.",
        difficulty: "Easy"
    },
    {
        question: "What does the z-index property do?",
        choices: ["Sets zoom level", "Controls element stacking order", "Sets animation speed", "Changes element size"],
        answer: 1,
        explanation: "The 'z-index' property specifies the stacking order of positioned elements (higher values appear on top).",
        difficulty: "Medium"
    },
    {
        question: "How do you make an element invisible but still occupy space?",
        choices: ["display: none", "visibility: hidden", "opacity: 0", "position: absolute"],
        answer: 1,
        explanation: "'visibility: hidden' hides the element but reserves its space, unlike 'display: none'.",
        difficulty: "Medium"
    },
    {
        question: "Which property creates rounded corners?",
        choices: ["corner-radius", "border-radius", "radius", "round-corner"],
        answer: 1,
        explanation: "The 'border-radius' property creates rounded corners on elements.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct CSS for a linear gradient?",
        choices: ["gradient(linear)", "linear-gradient()", "background-gradient()", "gradient()"],
        answer: 1,
        explanation: "linear-gradient() creates a gradient background with a smooth transition between colors.",
        difficulty: "Medium"
    },
    {
        question: "How do you change the mouse cursor style?",
        choices: ["cursor-style", "cursor", "pointer-style", "mouse"],
        answer: 1,
        explanation: "The 'cursor' property changes the mouse cursor appearance (pointer, text, hand, etc).",
        difficulty: "Easy"
    },
    {
        question: "Which property creates a shadow effect on text?",
        choices: ["text-shadow", "shadow", "text-effect", "font-shadow"],
        answer: 0,
        explanation: "The 'text-shadow' property adds a shadow to text with offset and blur.",
        difficulty: "Medium"
    },
    {
        question: "How do you select multiple elements in CSS?",
        choices: ["element1 + element2", "element1, element2", "element1 element2", "element1 | element2"],
        answer: 1,
        explanation: "Use a comma to select multiple elements with the same styling rules.",
        difficulty: "Easy"
    },
    {
        question: "What is a CSS pseudo-class?",
        choices: ["A class with special rules", "A keyword starting with :", "Used with JavaScript", "Applies to fake elements"],
        answer: 1,
        explanation: "Pseudo-classes (starting with :) define special states of elements, like :hover or :focus.",
        difficulty: "Medium"
    },
    {
        question: "Which property controls the transparency of an element?",
        choices: ["transparency", "opacity", "alpha", "visible"],
        answer: 1,
        explanation: "The 'opacity' property ranges from 0 (transparent) to 1 (opaque).",
        difficulty: "Easy"
    },
    {
        question: "How do you make text italic in CSS?",
        choices: ["font-style: italic", "text-italic: true", "italic: true", "style: italic"],
        answer: 0,
        explanation: "The 'font-style' property with value 'italic' makes text slanted.",
        difficulty: "Easy"
    },
    {
        question: "What does the 'float' property do?",
        choices: ["Makes element float in air", "Positions element left/right", "Makes element hover", "Creates animation"],
        answer: 1,
        explanation: "The 'float' property positions elements to the left or right, allowing text to wrap around it.",
        difficulty: "Medium"
    },
    {
        question: "Which CSS property controls line spacing?",
        choices: ["line-gap", "line-height", "spacing", "text-space"],
        answer: 1,
        explanation: "The 'line-height' property sets the vertical distance between lines of text.",
        difficulty: "Easy"
    },
    {
        question: "How do you apply CSS to a specific element only?",
        choices: ["Use class selector", "Use ID selector", "Use element selector", "All of above"],
        answer: 3,
        explanation: "You can use element selectors, class selectors, ID selectors, or combinations.",
        difficulty: "Easy"
    },
    {
        question: "What does the 'clear' property do in CSS?",
        choices: ["Clears background", "Prevents floating elements", "Removes margins", "Hides elements"],
        answer: 1,
        explanation: "The 'clear' property prevents elements from floating next to floating elements.",
        difficulty: "Medium"
    },
    {
        question: "Which property sets the letter spacing?",
        choices: ["letter-gap", "letter-space", "letter-spacing", "word-spacing"],
        answer: 2,
        explanation: "The 'letter-spacing' property controls the space between characters in text.",
        difficulty: "Easy"
    },
    {
        question: "How do you make a list horizontal instead of vertical?",
        choices: ["display: inline", "display: flex", "float: left on li", "All of above"],
        answer: 3,
        explanation: "You can use display: inline, display: flex, or float: left on list items.",
        difficulty: "Medium"
    },
    // JAVASCRIPT BASICS (Questions 61-90)
    {
        question: "What does JavaScript stand for?",
        choices: ["Java Source Code", "JavaScript Object Notation", "JavaScript is a programming language", "Just Another Script Language"],
        answer: 2,
        explanation: "JavaScript is a dynamic programming language that runs in web browsers.",
        difficulty: "Easy"
    },
    {
        question: "How do you declare a variable in JavaScript?",
        choices: ["v myVar", "variable myVar", "var myVar", "declare myVar"],
        answer: 2,
        explanation: "Use 'var', 'let', or 'const' keywords to declare variables in JavaScript.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct way to create a function in JavaScript?",
        choices: ["function myFunc() {}", "def myFunc() {}", "func myFunc() {}", "create function myFunc() {}"],
        answer: 0,
        explanation: "The 'function' keyword declares a function in JavaScript.",
        difficulty: "Easy"
    },
    {
        question: "How do you write an IF statement in JavaScript?",
        choices: ["if (x > 5)", "if x > 5", "if: x > 5", "if [x > 5]"],
        answer: 0,
        explanation: "IF statements use the syntax: if (condition) { code }",
        difficulty: "Easy"
    },
    {
        question: "What is the difference between '==' and '===' in JavaScript?",
        choices: ["No difference", "'==' compares type and value, '===' only value", "'==' only value, '===' compares type and value", "Only one is valid"],
        answer: 2,
        explanation: "'==' performs type coercion (loose equality), '===' checks type and value (strict equality).",
        difficulty: "Medium"
    },
    {
        question: "What does 'null' represent in JavaScript?",
        choices: ["Empty string", "No value (intentional)", "Undefined variable", "Zero"],
        answer: 1,
        explanation: "'null' is an assignment value representing no value (intentionally set).",
        difficulty: "Medium"
    },
    {
        question: "What is 'undefined' in JavaScript?",
        choices: ["Not declared variable", "Variable with no value assigned", "Null value", "Empty object"],
        answer: 1,
        explanation: "'undefined' means a variable exists but has no assigned value.",
        difficulty: "Medium"
    },
    {
        question: "How do you access an element with ID 'demo' using JavaScript?",
        choices: ["getElement('demo')", "getElementById('demo')", "document.get('demo')", "select('#demo')"],
        answer: 1,
        explanation: "document.getElementById('demo') returns the element with id='demo'.",
        difficulty: "Easy"
    },
    {
        question: "What is the correct syntax for an arrow function?",
        choices: ["function() => {}", "() => {}", "=> function() {}", "function -> {}"],
        answer: 1,
        explanation: "Arrow functions use syntax: (parameters) => { code }",
        difficulty: "Medium"
    },
    {
        question: "How do you add an event listener to an element?",
        choices: ["element.onEvent = function", "addEventListener('event', function)", "element.addEvent('event')", "createEventListener()"],
        answer: 1,
        explanation: "element.addEventListener('event', function) adds event listeners to elements.",
        difficulty: "Medium"
    },
    {
        question: "What is an array in JavaScript?",
        choices: ["A variable type", "An ordered list of values", "A function", "A loop structure"],
        answer: 1,
        explanation: "Arrays are ordered collections of values accessed by index, starting at 0.",
        difficulty: "Easy"
    },
    {
        question: "How do you access the first element of an array?",
        choices: ["array[1]", "array[0]", "array.first", "array[first]"],
        answer: 1,
        explanation: "Arrays use zero-based indexing, so the first element is array[0].",
        difficulty: "Easy"
    },
    {
        question: "What is the length of the array [1, 2, 3, 4, 5]?",
        choices: ["4", "5", "6", "undefined"],
        answer: 1,
        explanation: "The array has 5 elements, so array.length equals 5.",
        difficulty: "Easy"
    },
    {
        question: "How do you add an element to the end of an array?",
        choices: ["array.add()", "array.push()", "array.insert()", "array.append()"],
        answer: 1,
        explanation: "array.push() adds one or more elements to the end of an array.",
        difficulty: "Easy"
    },
    {
        question: "What does the 'this' keyword refer to?",
        choices: ["Current element", "Current object context", "Document object", "Global window object"],
        answer: 1,
        explanation: "'this' refers to the object that the function belongs to (context dependent).",
        difficulty: "Hard"
    },
    {
        question: "How do you check if a variable is a number?",
        choices: ["typeof x === 'number'", "isNumber(x)", "x.type === 'number'", "Number.is(x)"],
        answer: 0,
        explanation: "Use typeof x === 'number' to check if a variable is a number type.",
        difficulty: "Medium"
    },
    {
        question: "What is an object in JavaScript?",
        choices: ["A variable", "A collection of key-value pairs", "A function", "An array"],
        answer: 1,
        explanation: "Objects store data as properties (key-value pairs) and methods.",
        difficulty: "Easy"
    },
    {
        question: "How do you access an object property?",
        choices: ["object[property]", "object.property", "Both are correct", "getProperty(property)"],
        answer: 2,
        explanation: "Both dot notation (object.property) and bracket notation (object['property']) work.",
        difficulty: "Easy"
    },
    {
        question: "What is the 'map' method used for?",
        choices: ["Navigate maps", "Transform array elements", "Find elements", "Sort elements"],
        answer: 1,
        explanation: "array.map() creates a new array by applying a function to each element.",
        difficulty: "Medium"
    },
    {
        question: "How do you filter an array?",
        choices: ["array.filter()", "array.select()", "array.where()", "array.find()"],
        answer: 0,
        explanation: "array.filter() creates a new array with elements that pass a test.",
        difficulty: "Medium"
    },
    {
        question: "What does 'JSON' stand for?",
        choices: ["JavaScript Object Notation", "Java Source Object Name", "JavaScript Online Network", "JSON Object Name"],
        answer: 0,
        explanation: "JSON is a lightweight data format for storing and exchanging data.",
        difficulty: "Easy"
    },
    {
        question: "How do you parse JSON string to object?",
        choices: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.load()"],
        answer: 0,
        explanation: "JSON.parse() converts a JSON string into a JavaScript object.",
        difficulty: "Medium"
    },
    {
        question: "How do you convert an object to JSON string?",
        choices: ["JSON.parse()", "JSON.stringify()", "toString()", "JSON.convert()"],
        answer: 1,
        explanation: "JSON.stringify() converts a JavaScript object into a JSON string.",
        difficulty: "Medium"
    },
    {
        question: "What is the 'reduce' method?",
        choices: ["Removes elements", "Accumulates single value from array", "Sorts elements", "Filters elements"],
        answer: 1,
        explanation: "array.reduce() executes a reducer function to get a single value from an array.",
        difficulty: "Hard"
    },
    {
        question: "How do you loop through an array using for loop?",
        choices: ["for (let i in array)", "for (let i of array)", "for (let i = 0; i < array.length; i++)", "All of above"],
        answer: 3,
        explanation: "All three methods can iterate arrays, but each has different uses.",
        difficulty: "Easy"
    },
    {
        question: "What is a callback function?",
        choices: ["A function that calls itself", "A function passed as argument", "A function called at the end", "A function with return"],
        answer: 1,
        explanation: "A callback is a function passed as an argument to be executed later.",
        difficulty: "Medium"
    },
    {
        question: "What is a Promise in JavaScript?",
        choices: ["A variable type", "Represents eventual completion of async operation", "A loop statement", "An error handler"],
        answer: 1,
        explanation: "Promises represent the eventual result of an asynchronous operation.",
        difficulty: "Hard"
    },
    {
        question: "What does 'async' keyword do?",
        choices: ["Runs code asynchronously", "Declares async function", "Enables async/await", "All of above"],
        answer: 3,
        explanation: "'async' keyword enables async/await syntax for cleaner Promise handling.",
        difficulty: "Hard"
    },
    {
        question: "How do you handle errors in JavaScript?",
        choices: ["try...catch", "error handling", "try...except", "if...else"],
        answer: 0,
        explanation: "try...catch blocks handle errors and exceptions in JavaScript.",
        difficulty: "Medium"
    },
    {
        question: "What is localStorage in JavaScript?",
        choices: ["Stores data in memory", "Stores data locally in browser", "A data structure", "Session storage"],
        answer: 1,
        explanation: "localStorage stores data locally in the browser that persists across sessions.",
        difficulty: "Medium"
    },
    // FLEXBOX & GRID (Questions 91-120)
    {
        question: "What CSS property enables Flexbox?",
        choices: ["display: flex", "flex: enable", "flexbox: true", "flex-enable: 1"],
        answer: 0,
        explanation: "display: flex enables flexbox layout on a container element.",
        difficulty: "Easy"
    },
    {
        question: "What does 'justify-content' do in flexbox?",
        choices: ["Aligns vertically", "Aligns horizontally along main axis", "Aligns text", "Distributes space"],
        answer: 1,
        explanation: "'justify-content' aligns flex items horizontally along the main axis.",
        difficulty: "Easy"
    },
    {
        question: "What does 'align-items' do in flexbox?",
        choices: ["Aligns horizontally", "Aligns vertically along cross axis", "Aligns text", "Distributes items"],
        answer: 1,
        explanation: "'align-items' aligns flex items vertically along the cross axis.",
        difficulty: "Easy"
    },
    {
        question: "What is the default direction of flex items?",
        choices: ["Column", "Row", "Column-reverse", "Row-reverse"],
        answer: 1,
        explanation: "By default, flex items arrange in a row (left to right).",
        difficulty: "Easy"
    },
    {
        question: "How do you make flex items wrap to next line?",
        choices: ["flex-wrap: wrap", "wrap: true", "flex-break: wrap", "flex-line: wrap"],
        answer: 0,
        explanation: "flex-wrap: wrap allows flex items to wrap to the next line.",
        difficulty: "Easy"
    },
    {
        question: "What CSS property enables CSS Grid?",
        choices: ["display: grid", "grid: enable", "grid-layout: true", "grid-display: 1"],
        answer: 0,
        explanation: "display: grid enables CSS Grid layout on a container element.",
        difficulty: "Easy"
    },
    {
        question: "How do you define grid columns?",
        choices: ["grid: columns", "grid-template-columns", "grid-columns: ", "column-template"],
        answer: 1,
        explanation: "grid-template-columns defines the number and width of grid columns.",
        difficulty: "Easy"
    },
    {
        question: "How do you define grid rows?",
        choices: ["grid: rows", "grid-template-rows", "grid-rows: ", "row-template"],
        answer: 1,
        explanation: "grid-template-rows defines the number and height of grid rows.",
        difficulty: "Easy"
    },
    {
        question: "What does 'gap' property do in grid/flexbox?",
        choices: ["Sets width", "Creates space between items", "Aligns items", "Moves items"],
        answer: 1,
        explanation: "The 'gap' property creates space between flex/grid items.",
        difficulty: "Easy"
    },
    {
        question: "How do you span multiple grid columns?",
        choices: ["grid-column: span 2", "column-span: 2", "grid-span: 2", "span-column: 2"],
        answer: 0,
        explanation: "grid-column: span 2 makes an item span 2 columns.",
        difficulty: "Medium"
    },
    {
        question: "What is the 'fr' unit in CSS Grid?",
        choices: ["Frame", "Free space fraction", "Flexible ratio", "Function relative"],
        answer: 2,
        explanation: "The 'fr' unit (fraction) represents proportional space in grid layout.",
        difficulty: "Hard"
    },
    {
        question: "How do you center items in flexbox?",
        choices: ["justify-content: center; align-items: center", "center: true", "flex-center: true", "position: center"],
        answer: 0,
        explanation: "Use justify-content: center for horizontal and align-items: center for vertical centering.",
        difficulty: "Medium"
    },
    {
        question: "What does 'align-content' do?",
        choices: ["Aligns text", "Aligns flex lines", "Aligns single item", "Aligns text content"],
        answer: 1,
        explanation: "'align-content' aligns multiple flex lines along the cross axis.",
        difficulty: "Medium"
    },
    {
        question: "How do you make an item grow in flexbox?",
        choices: ["flex-grow: 1", "grow: 1", "flex: 1", "flex-increase: 1"],
        answer: 0,
        explanation: "flex-grow: 1 makes a flex item grow to fill available space.",
        difficulty: "Medium"
    },
    {
        question: "What does 'flex-shrink' do?",
        choices: ["Grows item", "Makes item smaller", "Makes item static", "Makes item hidden"],
        answer: 1,
        explanation: "flex-shrink determines how much a flex item shrinks when space is limited.",
        difficulty: "Medium"
    },
    {
        question: "What is the shorthand 'flex' property?",
        choices: ["Replaces all flex properties", "Combines flex-grow, flex-shrink, flex-basis", "Sets width only", "Sets height only"],
        answer: 1,
        explanation: "The 'flex' shorthand combines flex-grow, flex-shrink, and flex-basis.",
        difficulty: "Hard"
    },
    {
        question: "How do you create a responsive grid?",
        choices: ["Using media queries", "Using auto-fit or auto-fill", "Using repeat()", "Using minmax()"],
        answer: 3,
        explanation: "Use grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)) for responsive grids.",
        difficulty: "Hard"
    },
    {
        question: "What does 'order' property do?",
        choices: ["Sorts items", "Changes visual order of flex items", "Organizes items", "Arranges alphabetically"],
        answer: 1,
        explanation: "The 'order' property changes the visual order of flex items.",
        difficulty: "Medium"
    },
    {
        question: "How do you align one flex item differently?",
        choices: ["align-items on item", "align-self on item", "justify-self on item", "flex-align on item"],
        answer: 1,
        explanation: "'align-self' aligns a single flex item differently from others.",
        difficulty: "Medium"
    },
    {
        question: "What is 'auto' in grid template?",
        choices: ["Automatic size", "Based on content", "Full width/height", "All of above"],
        answer: 3,
        explanation: "'auto' sizes grid areas based on content or available space.",
        difficulty: "Medium"
    },
    {
        question: "How do you create equal-width columns in CSS Grid?",
        choices: ["grid-template-columns: 1fr 1fr 1fr", "grid-columns: equal", "repeat(3, 1fr)", "Both A and C"],
        answer: 3,
        explanation: "Both repeat(3, 1fr) and 1fr 1fr 1fr create three equal columns.",
        difficulty: "Medium"
    },
    {
        question: "What is the difference between justify and align?",
        choices: ["No difference", "justify = horizontal, align = vertical", "justify = vertical, align = horizontal", "justify for text"],
        answer: 1,
        explanation: "justify-* properties align along the main axis; align-* along the cross axis.",
        difficulty: "Hard"
    },
    {
        question: "How do you create nested grids?",
        choices: ["grid inside grid", "Use subgrid", "Set display: grid on grid child", "All of above"],
        answer: 2,
        explanation: "Set display: grid on a grid item to create a nested grid.",
        difficulty: "Hard"
    },
    {
        question: "What does 'minmax()' function do?",
        choices: ["Sets minimum and maximum", "Finds min/max value", "Sizes with constraints", "Constrains sizing"],
        answer: 2,
        explanation: "minmax(min, max) creates a size range for grid columns/rows.",
        difficulty: "Hard"
    },
    {
        question: "How do you use repeat() in grid?",
        choices: ["repeat(count, size)", "Repeats layout", "repeat(auto-fit, minmax())", "All of above"],
        answer: 2,
        explanation: "repeat(auto-fit, minmax(250px, 1fr)) creates responsive columns.",
        difficulty: "Hard"
    },
    {
        question: "What is the difference between Flexbox and Grid?",
        choices: ["Flexbox = 1D, Grid = 2D", "Flexbox for rows, Grid for columns", "Grid = flexible", "Same thing"],
        answer: 0,
        explanation: "Flexbox handles 1D layouts (rows OR columns); Grid handles 2D layouts (rows AND columns).",
        difficulty: "Hard"
    },
    {
        question: "How do you prevent flex items from shrinking?",
        choices: ["flex-shrink: 0", "flex-grow: 0", "flex-basis: auto", "flex: none"],
        answer: 0,
        explanation: "flex-shrink: 0 prevents flex items from shrinking below their size.",
        difficulty: "Medium"
    },
    {
        question: "What is the default value of flex-shrink?",
        choices: ["0", "1", "auto", "none"],
        answer: 1,
        explanation: "The default flex-shrink value is 1, allowing items to shrink.",
        difficulty: "Medium"
    },
    {
        question: "How do you create space-between distribution?",
        choices: ["justify-content: space-between", "justify-content: between", "space: between", "distribute: between"],
        answer: 0,
        explanation: "justify-content: space-between distributes items with space in between.",
        difficulty: "Easy"
    },
    {
        question: "What is 'flex-basis'?",
        choices: ["Growth factor", "Default size of flex item", "Shrink factor", "Alignment property"],
        answer: 1,
        explanation: "flex-basis defines the default size of a flex item before space distribution.",
        difficulty: "Hard"
    },
    // ADVANCED & BEST PRACTICES (Questions 121-150)
    {
        question: "What is semantic HTML?",
        choices: ["HTML with meaning", "Descriptive tags like <header>, <nav>, <main>", "Improves SEO", "All of above"],
        answer: 3,
        explanation: "Semantic HTML uses meaningful tags that describe content purpose.",
        difficulty: "Medium"
    },
    {
        question: "Why is accessibility important?",
        choices: ["For screen readers", "Legal requirement", "Inclusive for all users", "All of above"],
        answer: 3,
        explanation: "Accessibility ensures websites work for everyone, including people with disabilities.",
        difficulty: "Medium"
    },
    {
        question: "What is the ARIA attribute used for?",
        choices: ["Styling", "Improving accessibility", "Navigation", "Performance"],
        answer: 1,
        explanation: "ARIA (Accessible Rich Internet Applications) improves accessibility of dynamic content.",
        difficulty: "Hard"
    },
    {
        question: "What is a media query?",
        choices: ["Query for media files", "CSS for responsive design", "Device-specific styling", "All of above"],
        answer: 3,
        explanation: "Media queries apply CSS rules based on device characteristics like screen size.",
        difficulty: "Medium"
    },
    {
        question: "What is mobile-first design?",
        choices: ["Design for mobile first", "Then enhance for desktop", "Both are correct", "Design small screens first"],
        answer: 2,
        explanation: "Mobile-first is designing for mobile devices first, then scaling up for larger screens.",
        difficulty: "Medium"
    },
    {
        question: "What is CSS preprocessing?",
        choices: ["Using SASS/LESS", "Using variables in CSS", "Making CSS reusable", "All of above"],
        answer: 3,
        explanation: "CSS preprocessors like SASS/LESS add features like variables and mixins to CSS.",
        difficulty: "Hard"
    },
    {
        question: "What is a CSS variable?",
        choices: ["--variable-name", "Used for reusable values", "Can be updated in JavaScript", "All of above"],
        answer: 3,
        explanation: "CSS variables (custom properties) store reusable values and can be updated dynamically.",
        difficulty: "Medium"
    },
    {
        question: "What is the importance of page speed?",
        choices: ["User experience", "SEO ranking", "Conversion rates", "All of above"],
        answer: 3,
        explanation: "Fast pages improve user experience, SEO, and conversion rates.",
        difficulty: "Easy"
    },
    {
        question: "What is the critical rendering path?",
        choices: ["Loading HTML, CSS, JS", "Rendering optimized path", "Priority rendering sequence", "Browser rendering process"],
        answer: 3,
        explanation: "Critical rendering path is the sequence of steps to display a web page.",
        difficulty: "Hard"
    },
    {
        question: "What are Web APIs?",
        choices: ["APIs for web services", "Browser APIs like fetch", "DOM manipulation APIs", "All of above"],
        answer: 3,
        explanation: "Web APIs provide functionality for browsers like fetch, geolocation, and storage.",
        difficulty: "Hard"
    },
    {
        question: "What is event delegation?",
        choices: ["Managing events", "Attaching listeners to parent", "Efficiently handle events", "All of above"],
        answer: 3,
        explanation: "Event delegation attaches event listeners to parent elements to handle child events.",
        difficulty: "Hard"
    },
    {
        question: "What is the DOM?",
        choices: ["Document Object Model", "Represents page structure", "JavaScript can manipulate it", "All of above"],
        answer: 3,
        explanation: "The DOM is a tree structure representing HTML elements that JavaScript can modify.",
        difficulty: "Medium"
    },
    {
        question: "What is the difference between var, let, and const?",
        choices: ["var is global", "let is block-scoped", "const cannot be reassigned", "All are correct"],
        answer: 3,
        explanation: "var is function-scoped, let/const are block-scoped, const cannot be reassigned.",
        difficulty: "Hard"
    },
    {
        question: "What is hoisting in JavaScript?",
        choices: ["Variable declared at top", "Variables moved to top before execution", "Automatic variable creation", "Function prioritization"],
        answer: 2,
        explanation: "Hoisting moves variable/function declarations to the top of their scope.",
        difficulty: "Hard"
    },
    {
        question: "What is closure in JavaScript?",
        choices: ["Function ends", "Function with access to outer scope", "Nested function", "Inner function remembers outer variables"],
        answer: 3,
        explanation: "Closures allow inner functions to access outer function variables.",
        difficulty: "Hard"
    },
    {
        question: "What is the spread operator in JavaScript?",
        choices: ["...", "Expands iterables", "Used with arrays/objects", "All of above"],
        answer: 3,
        explanation: "The spread operator (...) expands arrays/objects into individual elements.",
        difficulty: "Hard"
    },
    {
        question: "What is destructuring in JavaScript?",
        choices: ["Breaking objects", "Extracting values from objects/arrays", "Unpacking values", "All of above"],
        answer: 3,
        explanation: "Destructuring extracts values from objects or arrays into separate variables.",
        difficulty: "Hard"
    },
    {
        question: "What is 'use strict' in JavaScript?",
        choices: ["Strict mode", "Makes code run in strict mode", "Prevents unsafe actions", "All of above"],
        answer: 3,
        explanation: "'use strict' enforces stricter parsing and error handling in JavaScript.",
        difficulty: "Medium"
    },
    {
        question: "What is content security policy (CSP)?",
        choices: ["Security header", "Controls resource loading", "Prevents XSS attacks", "All of above"],
        answer: 3,
        explanation: "CSP is a security policy that controls which resources can be loaded.",
        difficulty: "Hard"
    },
    {
        question: "What is cross-site scripting (XSS)?",
        choices: ["Malicious scripts injected", "Security vulnerability", "Occurs on client side", "All of above"],
        answer: 3,
        explanation: "XSS is a security vulnerability where malicious scripts are injected into pages.",
        difficulty: "Hard"
    },
    {
        question: "What are HTTP headers?",
        choices: ["Metadata about HTTP requests", "Control caching and security", "Include Content-Type", "All of above"],
        answer: 3,
        explanation: "HTTP headers provide metadata about requests/responses and control various behaviors.",
        difficulty: "Hard"
    },
    {
        question: "What is REST API?",
        choices: ["Representational State Transfer", "Uses HTTP methods (GET, POST, etc)", "Standard for web services", "All of above"],
        answer: 3,
        explanation: "REST API is an architectural style for building web services using HTTP methods.",
        difficulty: "Hard"
    },
    {
        question: "What is API rate limiting?",
        choices: ["Limits API requests", "Prevents server overload", "Protects from abuse", "All of above"],
        answer: 3,
        explanation: "Rate limiting restricts the number of requests a client can make.",
        difficulty: "Medium"
    },
    {
        question: "What is caching?",
        choices: ["Storing data temporarily", "Improves performance", "Used in browsers and servers", "All of above"],
        answer: 3,
        explanation: "Caching stores frequently accessed data to reduce load times.",
        difficulty: "Medium"
    },
    {
        question: "What is lazy loading?",
        choices: ["Delays loading", "Loads resources on demand", "Improves initial load time", "All of above"],
        answer: 3,
        explanation: "Lazy loading defers loading resources until they're actually needed.",
        difficulty: "Hard"
    },
    {
        question: "What are cookies?",
        choices: ["Store user data", "Sent with HTTP requests", "Have expiration dates", "All of above"],
        answer: 3,
        explanation: "Cookies store small amounts of user data sent automatically with requests.",
        difficulty: "Medium"
    },
    {
        question: "What is the same-origin policy?",
        choices: ["Security restriction", "Prevents cross-site requests", "Protects user data", "All of above"],
        answer: 3,
        explanation: "Same-origin policy restricts how documents can interact across different origins.",
        difficulty: "Hard"
    },
    {
        question: "What is CORS?",
        choices: ["Cross-Origin Resource Sharing", "Allows cross-origin requests", "Server-side security", "All of above"],
        answer: 3,
        explanation: "CORS is a mechanism that allows cross-origin requests with proper headers.",
        difficulty: "Hard"
    },
    {
        question: "What is web performance optimization?",
        choices: ["Reducing page load time", "Minimizing assets", "Code optimization", "All of above"],
        answer: 3,
        explanation: "Web performance optimization involves reducing load times and improving responsiveness.",
        difficulty: "Hard"
    },
    {
        question: "What is progressive enhancement?",
        choices: ["Basic functionality first", "Enhanced features for capable browsers", "Graceful degradation", "All of above"],
        answer: 3,
        explanation: "Progressive enhancement starts with basic features, adding enhancements for capable browsers.",
        difficulty: "Hard"
    }
];