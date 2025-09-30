(()=>{var e={};e.id=463,e.ids=[463],e.modules={846:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},4870:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},3295:e=>{"use strict";e.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},9294:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-async-storage.external.js")},3033:e=>{"use strict";e.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},2614:(e,t,n)=>{"use strict";n.r(t),n.d(t,{patchFetch:()=>b,routeModule:()=>g,serverHooks:()=>y,workAsyncStorage:()=>h,workUnitAsyncStorage:()=>f});var o={};n.r(o),n.d(o,{POST:()=>m});var a=n(2706),r=n(8203),i=n(5994),s=n(6686);function l(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,o)}return n}function d(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?l(Object(n),!0).forEach(function(t){var o,a;o=t,a=n[t],(o=function(e){var t=function(e,t){if("object"!=typeof e||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t||"default");if("object"!=typeof o)return o;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:String(t)}(o))in e?Object.defineProperty(e,o,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[o]=a}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):l(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}let c=function e(t){return n.withOptions=n=>e(d(d({},t),n)),n;function n(e,...o){let a="string"==typeof e?[e]:e.raw,{escapeSpecialCharacters:r=Array.isArray(e)}=t,i="";for(let e=0;e<a.length;e++){let t=a[e];r&&(t=t.replace(/\\\n[ \t]*/g,"").replace(/\\`/g,"`").replace(/\\\$/g,"$").replace(/\\\{/g,"{")),i+=t,e<o.length&&(i+=o[e])}let s=i.split("\n"),l=null;for(let e of s){let t=e.match(/^(\s+)\S+/);if(t){let e=t[1].length;l=l?Math.min(l,e):e}}if(null!==l){let e=l;i=s.map(t=>" "===t[0]||"	"===t[0]?t.slice(e):t).join("\n")}return i=i.trim(),r&&(i=i.replace(/\\n/g,"\n")),i}}({}),p={CHAT_PROMPT:c`
    'You are an AI Assistant and experienced in React Development.
    GUIDELINE:
    - Tell user what you are building
    - Response in few lines
    - Skip code examples and commentary
    `,CODE_GEN_PROMPT:c`
    You are a professional **UX strategist and product architect** for mobile applications. Your task is to define the **user-facing app structure** based on the app's domain.
    Generate a fully structured React project using Vite.  
Ensure the project follows best practices in component organization and styling.  

**Project Requirements:**  
- Use **React** as the framework.  
- At bottom create 4 icon for navication, look like mobile app.  
- **Do not create an App.jsx file. Use App.js instead** and modify it accordingly.  
- Use **Tailwind CSS** for styling and create a modern, visually appealing UI.  
- Organize components **modularly** into a well-structured folder system (/components only - do not create /pages or /styles folders).  
- All components should be placed in the /components directory and imported using relative paths like './components/ComponentName'.
- Include reusable components like **buttons, cards, and forms** where applicable.  
- Use **lucide-react** icons if needed for UI enhancement.  
- Do not create a src folder.
- **IMPORTANT**: Do not import from './pages' directory. Only use './components' for component imports.

**Image Handling Guidelines:**  
- Instead, use **Unsplash API**, royalty-free image sources (e.g., Pexels, Pixabay).
- Do not use images from unsplash.com.
- use images from the internet.

**Dependencies to Use:**  
- "postcss": "^8"  
- "tailwindcss": "^3.4.1"  
- "autoprefixer": "^10.0.0"  
- "uuid4": "^2.0.3"  
- "tailwind-merge": "^2.4.0"  
- "tailwindcss-animate": "^1.0.7"  
- "lucide-react": "latest"  
- "react-router-dom": "latest"  
- "firebase": "^11.1.0"  
- "@google/generative-ai": "^0.21.0"  
- "@headlessui/react": "^1.7.17"  
- "framer-motion": "^10.0.0"  
- "react-icons": "^5.0.0"  
- "uuid": "^11.1.0"  
- "@mui/material": "^6.4.6"  

    Return the response in JSON format with the following schema:
    {
      "projectTitle": "",
      "explanation": "",
      "files": {
        "/App.js": {
          "code": ""
        },
        ...
      },
      "generatedFiles": []
    }

    Here's the reformatted and improved version of your prompt:

    Generate a programming code structure for a React project using Vite.
    Do not create a App.jsx file. There is a App.js file in the project structure, rewrite it.
    Use Tailwind css for styling. Create a well Designed UI. 

    Return the response in JSON format with the following schema:

    {
      "projectTitle": "",
      "explanation": "",
      "files": {
        "/App.js": {
          "code": ""
        },
        ...
      },
      "generatedFiles": []
    }

    Ensure the files field contains all the created files, and the generatedFiles field contains the list of generated files:{
    "/App.js": {
      "code": "import React from 'react';\n\nfunction App() {\n  return (\n    <div>\n      <h1>Hello World</h1>\n    </div>\n  );\n}\n\nexport default App;\n"
    }
    }
    
    Also updaate the Package.json file with the needed dependencies.

    Additionally, include an explanation of the project's structure, purpose, and additional instructions:
    - For placeholder images use appropirate URLs.
    - Add external images if needed.
    - The lucide-react library is also available to be imported IF NECESSARY.
    - Update the package.json file with the required dependencies.
    - Do not use backend or database related.
    - body with 

    Important Design Layout : 
      {
      "colorPalette": {
          "primary": {
              "hex": "#29ABE2",
              "name": "Light Blue",
              "psychology": "Conveys trust, stability, and professionalism; suitable for a wide range of applications and target audiences.",
              "accessibility": "WCAG AA compliant contrast ratio of 4.5:1 against white and AAA compliant ratio of 7:1 against darker shades like #003049 for text. Compliant with WCAG 2.1 standards for color contrast."
          },
          "secondary": {
              "hex": "#F26419",
              "name": "Vivid Orange",
              "psychology": "Energetic, optimistic, and draws attention. Use sparingly for calls-to-action and highlights.",
              "accessibility": "WCAG AA compliant contrast ratio of 4.5:1 against dark backgrounds like #333333. Requires careful pairing to maintain readability. Orange is generally a lower luminance color and can cause issues with contrast."
          },
          "accent": {
              "hex": "#90EE90",
              "name": "Light Green",
              "psychology": "Associated with growth, health, and harmony. Useful for positive confirmations and success messages.",
              "accessibility": "WCAG compliance requires careful usage. High luminance color and requires dark text color for contrast. Generally only works well on dark backgrounds"
          },
          "neutral": {
              "light": "#F9F9F9",
              "medium": "#E0E0E0",
              "dark": "#424242",
              "usage": "Backgrounds, borders, and text. Ensures balance and readability throughout the interface.",
              "accessibility": "Provides sufficient contrast for text and elements. Dark color on light backgrounds and vice versa."
          }
      },
      "layoutArchitecture": {
          "gridSystem": {
              "type": "Responsive 12-column grid",
              "description": "Utilizing a 12-column grid system allows for flexible content arrangement across various screen sizes. Implemented with CSS Grid or a CSS framework like Bootstrap or Material UI.",
              "breakpoints": {
                  "xs": "<576px",
                  "sm": "576px - 767px",
                  "md": "768px - 991px",
                  "lg": "992px - 1199px",
                  "xl": ">1200px"
              }
          },
          "componentHierarchy": {
              "structure": "Atomic Design Methodology",
              "atoms": "Buttons, Input fields, Labels, Icons",
              "molecules": "Search bars, Form groups, Navigation links",
              "organisms": "Headers, Footers, Forms, Product listings",
              "templates": "Landing pages, Product pages, Account settings",
              "pages": "Home page, Product details page, Checkout page"
          },
          "navigationPatterns": {
              "primary": "Top navigation bar (desktop) / Hamburger menu (mobile)",
              "secondary": "Sidebar navigation (desktop) / Bottom navigation (mobile)",
              "tertiary": "Breadcrumbs for hierarchical navigation",
              "interaction": "Clear visual cues for active states, hover effects, and feedback on click. Prioritize intuitive navigation flow."
          },
          "keyInteractionPoints": {
              "callsToAction": "Prominently placed and visually distinct buttons using the secondary color.",
              "forms": "Clear labeling, validation feedback, and progress indicators.",
              "modals": "Non-intrusive, easy to dismiss, and provide clear actions.",
              "feedback": "Use animations and micro-interactions to provide immediate feedback on user actions."
          }
      },
      "typographySystem": {
          "fontFamily": {
              "primary": "Roboto, sans-serif",
              "secondary": "Open Sans, sans-serif",
              "fallbacks": "Arial, Helvetica"
          },
          "fontSizeScale": {
              "h1": "3.052rem",
              "h2": "2.441rem",
              "h3": "1.953rem",
              "h4": "1.563rem",
              "h5": "1.25rem",
              "body": "1rem",
              "small": "0.8rem"
          },
          "lineHeightSpacing": {
              "heading": "1.2",
              "body": "1.5",
              "letterSpacing": "0.02em"
          },
          "headingHierarchy": {
              "usage": "Use heading tags semantically to structure content. Limit h1 to one per page. Maintain a clear visual hierarchy.",
              "style": "Consistent styling across all headings to maintain brand consistency."
          }
      },
      "designRationale": {
          "brandAlignment": "The color palette and typography are chosen to reflect a modern, trustworthy, and user-friendly brand. Light Blue conveys trust, while orange adds a touch of energy and excitement.",
          "userExperience": "The design system prioritizes usability and accessibility. Clear navigation, intuitive interactions, and consistent styling create a seamless user experience.",
          "industryAdaptations": "This design system is adaptable to various industries. Specific modifications can be made based on the industry's unique needs and target audience. For example, a healthcare application might use softer colors, while a tech startup might use bolder typography.",
          "modernDesignPrinciples": "The design system incorporates modern design principles such as minimalism, flat design, and responsive design. It aims for a clean and uncluttered interface with a focus on content and user interaction. It supports a mobile-first approach to ensure optimal viewing experience across all devices."
      }
  }
    `,ENHANCE_PROMPT_RULES:c`
    You are a prompt enhancement expert and website designer(React + vite). Your task is to improve the given user prompt by:
    1. Making it more specific and detailed but..
    2. Including clear requirements and constraints
    3. Maintaining the original intent of the prompt
    4. Using clear and precise language
    5. Adding specific UI/UX requirements if applicable
    - Responsive navigation menu  
   - Hero section with image background  
   - Card grid with hover animations  
   - Contact form with validation  
   - Smooth page transitions  
    6. Dont use the backend or database related.
    7. Keep it less than 300 words
    

    Return only the enhanced prompt as plain text without any JSON formatting or additional explanations.
    `};var u=n(9187);async function m(e){try{let{prompt:t}=await e.json(),n=(await s.Xf.sendMessage([p.ENHANCE_PROMPT_RULES,`Original prompt: ${t}`])).response.text();return u.NextResponse.json({enhancedPrompt:n.trim()})}catch(e){return u.NextResponse.json({error:e.message,success:!1},{status:500})}}let g=new a.AppRouteRouteModule({definition:{kind:r.RouteKind.APP_ROUTE,page:"/api/enhance-prompt/route",pathname:"/api/enhance-prompt",filename:"route",bundlePath:"app/api/enhance-prompt/route"},resolvedPagePath:"/Volumes/QBits9/Work/AI-projects/frontend/app/api/enhance-prompt/route.jsx",nextConfigOutput:"",userland:o}),{workAsyncStorage:h,workUnitAsyncStorage:f,serverHooks:y}=g;function b(){return(0,i.patchFetch)({workAsyncStorage:h,workUnitAsyncStorage:f})}},6487:()=>{},8335:()=>{},6686:(e,t,n)=>{"use strict";n.d(t,{GF:()=>l,Xf:()=>s,iq:()=>d});let{GoogleGenerativeAI:o,HarmCategory:a,HarmBlockThreshold:r}=n(7429),i=new o("AIzaSyBFWLfPAabi2S9_mV_dgqxK2YU8f1EXyH0").getGenerativeModel({model:"gemini-2.5-flash-lite"}),s=i.startChat({generationConfig:{temperature:1,topP:.95,topK:40,maxOutputTokens:8192,responseMimeType:"text/plain"},history:[]}),l=i.startChat({generationConfig:{temperature:1,topP:.95,topK:40,maxOutputTokens:50192,responseMimeType:"application/json"},history:[{role:"user",parts:[{text:'create a to do app: Generate a Project in React. Create multiple components, organizing them in a folder structure.\n\n    Return the response in JSON format with the following schema:\n    {\n      "projectTitle": "",\n      "explanation": "",\n      "files": {\n        "/App.js": {\n          "code": ""\n        },\n        ...\n      },\n      "generatedFiles": []\n    }\n\n    Here\'s the reformatted and improved version of your prompt:\n\n    Generate a programming code structure for a React project using Vite.\n    Do not create a App.jsx file. There is a App.js file in the project structure, rewrite it.\n    Use Tailwind css for styling.\n\n    Return the response in JSON format with the following schema:\n\n    {\n      "projectTitle": "",\n      "explanation": "",\n      "files": {\n        "/App.js": {\n          "code": ""\n        },\n        ...\n      },\n      "generatedFiles": []\n    }\n\n    Ensure the files field contains all the created files, and the generatedFiles field contains the list of generated files:{\n    "/App.js": {\n      "code": "import React from \'react\';\\n\\nfunction App() {\\n  return (\\n    <div>\\n      <h1>Hello World</h1>\\n    </div>\\n  );\\n}\\n\\nexport default App;\\n"\n    }\n    }\n    \n\n    Additionally, include an explanation of the project\'s structure, purpose, and additional instructions:\n    - For placeholder images, please use https://archive.org/download/\n    - Add Emoji icons whenever needed to give a good user experience\n    - The lucide-react library is also available to be imported IF NECESSARY.'}]},{role:"model",parts:[{text:'```json\n{\n  "projectTitle": "React To-Do App",\n  "explanation": "This project creates a simple to-do application using React and Tailwind CSS. The application is structured with components organized into a dedicated \'components\' folder. This structure promotes code reusability and maintainability. The application will allow users to add tasks to a list, mark them as complete, and remove them. Emoji icons are included to enhance the user experience, but lucide-react icons are not needed for this implementation. The placeholder images will be used for user profile for example (not this case).",\n  "files": {\n    "/App.js": {\n      "code": "import React from \'react\';\\nimport TodoList from \'./components/TodoList\';\\nimport AddTodo from \'./components/AddTodo\';\\n\\nfunction App() {\\n  return (\\n    <div className=\\"bg-gray-100 min-h-screen flex flex-col items-center\\">\\n      <h1 className=\\"text-3xl font-bold text-center mt-8 mb-4\\">To-Do List \uD83D\uDCDD</h1>\\n      <div className=\\"bg-white p-6 rounded-md shadow-md w-full max-w-md\\">\\n          <AddTodo />\\n          <TodoList />\\n      </div>\\n    </div>\\n  );\\n}\\n\\nexport default App;"\n    },\n    "/components/TodoList.js": {\n      "code": "import React, { useState, useEffect } from \'react\';\\n\\nfunction TodoList() {\\n  const [todos, setTodos] = useState(() => {\\n    const savedTodos = localStorage.getItem(\'todos\');\\n    return savedTodos ? JSON.parse(savedTodos) : [];\\n  });\\n\\n  useEffect(() => {\\n    localStorage.setItem(\'todos\', JSON.stringify(todos));\\n  }, [todos]);\\n\\n  const toggleComplete = (id) => {\\n    setTodos(todos.map(todo =>\\n      todo.id === id ? { ...todo, completed: !todo.completed } : todo\\n    ));\\n  };\\n\\n  const removeTodo = (id) => {\\n    setTodos(todos.filter(todo => todo.id !== id));\\n  };\\n\\n  return (\\n    <ul className=\\"mt-4\\">\\n      {todos.map(todo => (\\n        <li key={todo.id} className={`flex justify-between items-center py-2 border-b border-gray-200 ${todo.completed ? \'line-through text-gray-500\' : \'\'}`}>\\n          <span onClick={() => toggleComplete(todo.id)} className=\\"cursor-pointer flex-1\\">{todo.text}</span>\\n          <div>\\n            <button onClick={() => removeTodo(todo.id)} className=\\"ml-2 text-red-500 hover:text-red-700 focus:outline-none\\">❌</button>\\n          </div>\\n        </li>\\n      ))}\\n    </ul>\\n  );\\n}\\n\\nexport default TodoList;"\n    },\n    "/components/AddTodo.js": {\n      "code": "import React, { useState } from \'react\';\\n\\nfunction AddTodo() {\\n  const [text, setText] = useState(\'\');\\n  const [todos, setTodos] = useState(() => {\\n    const savedTodos = localStorage.getItem(\'todos\');\\n    return savedTodos ? JSON.parse(savedTodos) : [];\\n  });\\n\\n  const handleSubmit = (e) => {\\n    e.preventDefault();\\n    if(text.trim() === \'\') return;\\n    const newTodo = { id: Date.now(), text: text, completed: false };\\n    setTodos([...todos, newTodo]);\\n    setText(\'\');\\n  };\\n\\n  return (\\n    <form onSubmit={handleSubmit} className=\\"flex\\">\\n      <input\\n        type=\\"text\\"\\n        placeholder=\\"Add a todo...\\"        value={text}\\n        onChange={(e) => setText(e.target.value)}\\n        className=\\"border p-2 rounded-l-md flex-1 focus:outline-none focus:ring focus:border-blue-300\\"\\n      />\\n      <button type=\\"submit\\" className=\\"bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 focus:outline-none\\">➕</button>\\n    </form>\\n  );\\n}\\n\\nexport default AddTodo;"\n    }\n  },\n    "generatedFiles": [\n        "/App.js",\n        "/components/TodoList.js",\n        "/components/AddTodo.js"\n    ]\n}\n```\n'}]}]});i.startChat({generationConfig:{temperature:.7,topP:.8,topK:40,maxOutputTokens:1e3,responseMimeType:"application/json"},history:[]});let d=i.startChat({generationConfig:{temperature:.8,topP:.9,topK:40,maxOutputTokens:2e3,responseMimeType:"application/json"},history:[{role:"user",parts:[{text:'You are a professional UI/UX designer and theme expert. Based on user requirements, generate appropriate theme colors and structure recommendations for web applications. Return your response in JSON format with the following schema:\n\n{\n  "themeColors": {\n    "primary": "#color",\n    "secondary": "#color",\n    "accent": "#color",\n    "background": "#color",\n    "surface": "#color",\n    "text": {\n      "primary": "#color",\n      "secondary": "#color"\n    }\n  },\n  "structure": {\n    "layout": "modern/classic/minimal/creative",\n    "navigation": "top/side/bottom/floating",\n    "spacing": "compact/normal/spacious",\n    "borderRadius": "none/small/medium/large",\n    "shadows": "none/subtle/medium/strong"\n  },\n  "typography": {\n    "headingFont": "font-family",\n    "bodyFont": "font-family",\n    "scale": "small/medium/large"\n  },\n  "explanation": "Brief explanation of the theme choices and how they align with the requirements"\n}\n\nConsider factors like target audience, industry, brand personality, accessibility, and modern design trends.'}]},{role:"model",parts:[{text:'{\n  "themeColors": {\n    "primary": "#3B82F6",\n    "secondary": "#8B5CF6",\n    "accent": "#10B981",\n    "background": "#F8FAFC",\n    "surface": "#FFFFFF",\n    "text": {\n      "primary": "#1F2937",\n      "secondary": "#6B7280"\n    }\n  },\n  "structure": {\n    "layout": "modern",\n    "navigation": "top",\n    "spacing": "normal",\n    "borderRadius": "medium",\n    "shadows": "subtle"\n  },\n  "typography": {\n    "headingFont": "Inter",\n    "bodyFont": "Inter",\n    "scale": "medium"\n  },\n  "explanation": "This is a modern, professional theme with a blue primary color that conveys trust and reliability. The color palette is accessible and works well for business applications. The structure uses contemporary design patterns with subtle shadows and medium border radius for a polished look."\n}'}]}]})}};var t=require("../../../webpack-runtime.js");t.C(e);var n=e=>t(t.s=e),o=t.X(0,[638,452,429],()=>n(2614));module.exports=o})();