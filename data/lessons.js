const lessons = {
  ADD: {
    title: "ADD",
    emoji: "➕",
    meaning: "Copies files and also supports URLs and tar extraction.",
    simpleExplanation: "ADD is COPY's more powerful cousin. It can copy local files, download from URLs, and automatically unpack compressed files — all in one instruction.",
    whyPeopleUseIt: "Use ADD when you need its extra features: downloading remote files or automatically extracting archives. For simple file copying, stick with COPY.",
    realLifeExample: {
      title: "📦 Delivery with Unpacking Service",
      description: "You order furniture online. COPY would deliver the box to your door. ADD would deliver the box, bring it inside, open it, remove the packaging, and set up the furniture. It's delivery PLUS unpacking."
    },
    codeExample: `FROM node:18-alpine\n\n# Simple file copy (like COPY)\nADD app.js /app/\n\n# Download from URL\nADD https://example.com/data.tar.gz /tmp/\n\n# Auto-extract archives\nADD project.tar.gz /app/`,
    stepByStep: [
      {
        step: 1,
        title: "Basic copy",
        description: "ADD app.js /app/ works exactly like COPY for local files."
      },
      {
        step: 2,
        title: "URL download",
        description: "ADD can download files from URLs. COPY cannot do this."
      },
      {
        step: 3,
        title: "Auto-extract",
        description: "If the source is a .tar file, ADD automatically extracts it to the destination."
      }
    ],
    commonMistake: {
      mistake: "Using ADD for simple file copying",
      explanation: "Docker recommends using COPY for simple file transfers. Only use ADD when you need URL downloads or auto-extraction."
    },
    summary: "ADD is super-COPY that can download and unpack — use it only when you need its special powers.",
    quiz: [
      {
        question: "When should you use ADD instead of COPY?",
        options: [
          "For all file operations",
          "When you need to download from a URL or extract archives",
          "Never",
          "Only for text files"
        ],
        correct: 1,
        explanation: "ADD's special features are URL downloads and automatic archive extraction."
      },
      {
        question: "What extra feature does ADD have that COPY doesn't?",
        options: [
          "Creating folders",
          "Running commands",
          "Auto-extracting tar files",
          "Setting permissions"
        ],
        correct: 2,
        explanation: "ADD automatically extracts .tar archives, while COPY just copies them as-is."
      },
      {
        question: "What does Docker recommend for simple file copying?",
        options: [
          "Use ADD instead of COPY",
          "Use both together",
          "Never copy files",
          "Use COPY instead of ADD"
        ],
        correct: 3,
        explanation: "Docker recommends using COPY for simple file transfers and only using ADD when you need its special features."
      }
    ]
  },

  FROM: {
    title: "FROM",
    emoji: "🏗️",
    meaning: "Tells Docker which base image to start building from.",
    simpleExplanation: "Think of FROM like choosing a foundation for a house. You don't start from empty ground — you pick a ready-made base that already has walls and plumbing.",
    whyPeopleUseIt: "Every project needs a starting point. FROM saves you time by giving you a pre-built environment instead of building everything from scratch.",
    realLifeExample: {
      title: "🏠 Choosing a Pre-Built House",
      description: "Instead of building a house brick by brick, you choose a pre-built house design. That house already has walls, windows, and doors. You just add your furniture and decorations. FROM works the same way — it gives you a ready-to-use base."
    },
    codeExample: `FROM node:18-alpine\n\n# This pulls Node.js version 18\n# Alpine is a small, fast version\n# Now you have Node.js ready to use`,
    stepByStep: [
      {
        step: 1,
        title: "Write FROM",
        description: "This keyword tells Docker you're choosing a base image to start with."
      },
      {
        step: 2,
        title: "Choose your image",
        description: "node:18-alpine is the image name. It includes Node.js version 18 on a lightweight Linux system."
      },
      {
        step: 3,
        title: "Ready to build",
        description: "After this line, you can start adding your own code and configurations on top of this base."
      }
    ],
    commonMistake: {
      mistake: "Forgetting to specify a version tag",
      explanation: "If you just write FROM node without a version, you might get an unexpected version. Always specify the version, like node:18 or ubuntu:22.04."
    },
    summary: "FROM picks your starting base — it's always the first instruction in a Dockerfile.",
    quiz: [
      {
        question: "What does FROM do in a Dockerfile?",
        options: [
          "Copies files into the container",
          "Runs a command",
          "Chooses the base image to start from",
          "Exposes a port"
        ],
        correct: 2,
        explanation: "FROM selects the base image, like choosing a foundation for a building."
      },
      {
        question: "Why is FROM always the first instruction?",
        options: [
          "It's just a convention, not required",
          "You need a base before you can add anything else",
          "To make the file look organized",
          "Because Docker requires alphabetical order"
        ],
        correct: 1,
        explanation: "You must have a base image before you can build on top of it with other instructions."
      },
      {
        question: "What happens if you write FROM node without a version?",
        options: [
          "Docker will ask you to specify one",
          "The build will fail",
          "You might get an unexpected version",
          "It defaults to the oldest version"
        ],
        correct: 2,
        explanation: "Without a version tag, Docker uses the 'latest' tag which might not be what you expect."
      }
    ]
  },

  RUN: {
    title: "RUN",
    emoji: "⚡",
    meaning: "Executes commands during the image build process.",
    simpleExplanation: "RUN tells Docker to perform an action, like installing software or creating folders. It's like following recipe steps while cooking — each RUN is one step.",
    whyPeopleUseIt: "You use RUN to set up your environment — installing dependencies, updating packages, or configuring the system before your app starts.",
    realLifeExample: {
      title: "👨‍🍳 Preparing Ingredients Before Cooking",
      description: "Before you cook a meal, you RUN errands: wash vegetables, chop onions, preheat the oven. Each RUN is one preparation step that gets your kitchen ready. After all RUNs are done, your kitchen (container) is ready for cooking (running your app)."
    },
    codeExample: `FROM node:18-alpine\n\n# Update package list\nRUN apk update\n\n# Install Python\nRUN apk add python3\n\n# Create app directory\nRUN mkdir -p /app`,
    stepByStep: [
      {
        step: 1,
        title: "Update packages",
        description: "RUN apk update refreshes the list of available software, like updating your app store."
      },
      {
        step: 2,
        title: "Install Python",
        description: "RUN apk add python3 installs Python, adding a new tool to your environment."
      },
      {
        step: 3,
        title: "Create a folder",
        description: "RUN mkdir -p /app creates a new folder called 'app' for your project files."
      }
    ],
    commonMistake: {
      mistake: "Combining too many commands in one RUN",
      explanation: "While you can chain commands with &&, putting too many in one RUN makes debugging difficult. If something fails, you won't know which step caused it."
    },
    summary: "RUN executes setup commands during image building — like preparation steps in a recipe.",
    quiz: [
      {
        question: "When does RUN execute?",
        options: [
          "When the container starts",
          "During image building",
          "Every time you save a file",
          "Only on weekends"
        ],
        correct: 1,
        explanation: "RUN commands execute when you build the Docker image, not when the container runs."
      },
      {
        question: "What would you use RUN for?",
        options: [
          "Starting your application",
          "Exposing a port",
          "Installing software packages",
          "Copying files from your computer"
        ],
        correct: 2,
        explanation: "RUN is perfect for installation commands like apt-get install or npm install."
      },
      {
        question: "What happens if a RUN command fails?",
        options: [
          "Docker skips it and continues",
          "It retries automatically 3 times",
          "The build stops with an error",
          "Nothing, it just shows a warning"
        ],
        correct: 2,
        explanation: "If any RUN command fails, the entire build process stops and you need to fix the error."
      }
    ]
  },

  COPY: {
    title: "COPY",
    emoji: "📋",
    meaning: "Copies files from your local machine into the Docker image.",
    simpleExplanation: "COPY moves your project files into the container. It's like packing your belongings into a moving truck — your files go from your computer into the container.",
    whyPeopleUseIt: "Your application code lives on your computer, but needs to be inside the container to run. COPY bridges that gap by transferring your files into the image.",
    realLifeExample: {
      title: "📦 Packing a Moving Box",
      description: "You have items on your shelf (your computer). You pack them into a box (the container). COPY is the action of moving items from the shelf into the box. The items now exist in both places — on your shelf and in the box."
    },
    codeExample: `FROM node:18-alpine\n\n# Set working directory\nWORKDIR /app\n\n# Copy package files first\nCOPY package*.json ./\n\n# Then copy everything else\nCOPY . .`,
    stepByStep: [
      {
        step: 1,
        title: "Copy package files",
        description: "COPY package*.json ./ copies only package.json and package-lock.json first. This helps with caching."
      },
      {
        step: 2,
        title: "Copy all files",
        description: "COPY . . copies everything from your current folder into the container's working directory."
      },
      {
        step: 3,
        title: "Order matters",
        description: "Copying package files separately means Docker can cache the npm install step if dependencies haven't changed."
      }
    ],
    commonMistake: {
      mistake: "Confusing source and destination order",
      explanation: "The first path is from YOUR computer, the second is where it goes IN the container. It's always COPY <source> <destination>."
    },
    summary: "COPY transfers your files from your computer into the image — like packing a suitcase.",
    quiz: [
      {
        question: "In COPY package.json /app/, which is the destination?",
        options: [
          "package.json",
          "/app/",
          "COPY",
          "Your computer"
        ],
        correct: 1,
        explanation: "/app/ is where the file will be placed inside the container."
      },
      {
        question: "When should you use COPY?",
        options: [
          "To install software",
          "To start your application",
          "To create a new user",
          "To move your project files into the image"
        ],
        correct: 3,
        explanation: "COPY is specifically for transferring files from your local machine into the Docker image."
      },
      {
        question: "Why copy package.json separately from other files?",
        options: [
          "It's required by Docker",
          "To make the file smaller",
          "So Docker can cache the npm install step",
          "package.json must be first alphabetically"
        ],
        correct: 2,
        explanation: "Copying package files first allows Docker to cache the npm install layer if dependencies haven't changed."
      }
    ]
  },

  WORKDIR: {
    title: "WORKDIR",
    emoji: "📁",
    meaning: "Sets the working directory for subsequent instructions.",
    simpleExplanation: "WORKDIR is like choosing which folder to work in. Once set, all future commands (RUN, COPY, CMD) will use this folder as their starting point.",
    whyPeopleUseIt: "Without WORKDIR, you'd need to specify the full path every time. WORKDIR makes your Dockerfile cleaner and prevents files from being scattered in random locations.",
    realLifeExample: {
      title: "📚 Choosing Your Study Desk",
      description: "In a library, you pick a desk to work at. All your books, laptop, and notes stay on that desk. WORKDIR is like saying 'I'll work at desk number 3' — everything you do now happens at that desk."
    },
    codeExample: `FROM node:18-alpine\n\n# Set working directory\nWORKDIR /app\n\n# Now all paths are relative to /app\nCOPY package.json .\nRUN npm install\nCOPY . .`,
    stepByStep: [
      {
        step: 1,
        title: "Set the directory",
        description: "WORKDIR /app creates the /app folder (if it doesn't exist) and moves into it."
      },
      {
        step: 2,
        title: "Use relative paths",
        description: "After WORKDIR, you can use . (dot) to refer to the current directory instead of typing /app every time."
      },
      {
        step: 3,
        title: "All commands follow",
        description: "Every COPY, RUN, or CMD after WORKDIR will execute inside /app unless you change it again."
      }
    ],
    commonMistake: {
      mistake: "Using relative paths before setting WORKDIR",
      explanation: "If you COPY . . before setting WORKDIR, files might end up in the root directory. Always set WORKDIR early in your Dockerfile."
    },
    summary: "WORKDIR sets your current folder — like choosing which desk to work at.",
    quiz: [
      {
        question: "What does the dot (.) mean after setting WORKDIR?",
        options: [
          "The root directory",
          "The current working directory",
          "Your home folder",
          "Nothing special"
        ],
        correct: 1,
        explanation: "The dot refers to whatever directory WORKDIR has set as current."
      },
      {
        question: "What happens if the WORKDIR folder doesn't exist?",
        options: [
          "The build fails",
          "It uses the root directory",
          "Docker creates it automatically",
          "It asks you to create it"
        ],
        correct: 2,
        explanation: "Docker automatically creates the directory if it doesn't exist."
      },
      {
        question: "Where should you place WORKDIR in your Dockerfile?",
        options: [
          "At the very end",
          "After CMD",
          "Nowhere specific",
          "Early, before COPY and RUN commands"
        ],
        correct: 3,
        explanation: "Set WORKDIR early so all subsequent commands operate in the correct directory."
      }
    ]
  },

  CMD: {
    title: "CMD",
    emoji: "▶️",
    meaning: "Defines the default command to run when the container starts.",
    simpleExplanation: "CMD sets what happens when your container launches. It's like setting a default action — when you turn on a music player, it starts playing. CMD makes your container start doing its job.",
    whyPeopleUseIt: "Every container needs to know what to do when it starts. CMD provides that default command. Users can override it if needed.",
    realLifeExample: {
      title: "⏰ Setting a Morning Alarm",
      description: "Your alarm is set to 7 AM with your favorite song. When 7 AM comes, the song plays automatically. CMD is like that alarm setting — it's the automatic action that happens when the container starts."
    },
    codeExample: `FROM node:18-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\n\n# Start the application\nCMD ["npm", "start"]`,
    stepByStep: [
      {
        step: 1,
        title: "Use array format",
        description: "CMD [\"npm\", \"start\"] is the preferred format. Each part is a separate string in an array."
      },
      {
        step: 2,
        title: "Runs on container start",
        description: "This command only executes when you run the container, not during the build process."
      },
      {
        step: 3,
        title: "Can be overridden",
        description: "Users can override CMD by providing a different command when running the container."
      }
    ],
    commonMistake: {
      mistake: "Using CMD for build-time tasks",
      explanation: "CMD is NOT for building the image. Use RUN for build tasks. CMD is only for what happens when the container starts running."
    },
    summary: "CMD defines the default startup action — like setting what happens when you press 'Play'.",
    quiz: [
      {
        question: "When does CMD execute?",
        options: [
          "During image building",
          "When you save the file",
          "When the container starts",
          "Every hour"
        ],
        correct: 2,
        explanation: "CMD runs when you start the container, not during the docker build process."
      },
      {
        question: "Can CMD be overridden?",
        options: [
          "No, it's permanent",
          "Only on Tuesdays",
          "Only if you use ENTRYPOINT",
          "Yes, by providing a command when running the container"
        ],
        correct: 3,
        explanation: "CMD provides a default that can be easily overridden when running the container."
      },
      {
        question: "What's the correct format for CMD?",
        options: [
          "CMD npm start",
          "CMD [npm start]",
          "CMD [\"npm\", \"start\"]",
          "CMD {npm start}"
        ],
        correct: 2,
        explanation: "The preferred format is CMD [\"executable\", \"param1\", \"param2\"] using JSON array syntax."
      }
    ]
  },

  ENTRYPOINT: {
    title: "ENTRYPOINT",
    emoji: "🎯",
    meaning: "Configures a container that will run as an executable.",
    simpleExplanation: "ENTRYPOINT sets the main command that always runs. Unlike CMD, it's harder to override. Think of it as the container's one true purpose — like a toaster's only job is to toast.",
    whyPeopleUseIt: "When you want your container to always run a specific program, use ENTRYPOINT. It makes your container behave like a single-purpose tool.",
    realLifeExample: {
      title: "🍞 A Toaster's Purpose",
      description: "A toaster has one job: toast bread. You can't easily make it blend smoothies. ENTRYPOINT makes your container like a toaster — dedicated to one main function that doesn't change."
    },
    codeExample: `FROM node:18-alpine\nWORKDIR /app\nCOPY . .\n\n# ENTRYPOINT sets the main program\nENTRYPOINT ["node"]\n\n# CMD provides default arguments\nCMD ["server.js"]`,
    stepByStep: [
      {
        step: 1,
        title: "ENTRYPOINT sets the program",
        description: "ENTRYPOINT [\"node\"] means this container will always run Node.js as its main process."
      },
      {
        step: 2,
        title: "CMD adds arguments",
        description: "CMD [\"server.js\"] provides the default file for Node to run. Users can change the file but not the Node command."
      },
      {
        step: 3,
        title: "Combined result",
        description: "Together they execute: node server.js. The user can override server.js but not node."
      }
    ],
    commonMistake: {
      mistake: "Confusing ENTRYPOINT and CMD purposes",
      explanation: "ENTRYPOINT is for the unchanging main program. CMD is for changeable default arguments. Don't use ENTRYPOINT for arguments or CMD for the main program."
    },
    summary: "ENTRYPOINT defines the container's fixed purpose — like a toaster only toasts.",
    quiz: [
      {
        question: "What's the main difference between ENTRYPOINT and CMD?",
        options: [
          "ENTRYPOINT runs during build, CMD at runtime",
          "ENTRYPOINT is harder to override than CMD",
          "There is no difference",
          "CMD is always first"
        ],
        correct: 1,
        explanation: "ENTRYPOINT is designed to be the fixed command, while CMD provides easily changeable defaults."
      },
      {
        question: "Can you override ENTRYPOINT when running a container?",
        options: [
          "No, it's completely fixed",
          "Yes, with the --entrypoint flag",
          "Only with CMD",
          "Only on Tuesdays"
        ],
        correct: 1,
        explanation: "You can override ENTRYPOINT using docker run --entrypoint, but it's harder than overriding CMD."
      },
      {
        question: "In ENTRYPOINT ['node'] CMD ['app.js'], what runs?",
        options: [
          "app.js node",
          "node app.js",
          "node",
          "app.js"
        ],
        correct: 1,
        explanation: "ENTRYPOINT and CMD combine: ENTRYPOINT sets the program (node), CMD adds default arguments (app.js)."
      }
    ]
  },

  ENV: {
    title: "ENV",
    emoji: "🏷️",
    meaning: "Sets environment variables in the container.",
    simpleExplanation: "ENV creates labeled values you can reuse. It's like labeling a jar 'Sugar' — whenever you need sugar, you just look for that label instead of opening every jar.",
    whyPeopleUseIt: "Apps need configuration like database URLs or API keys. ENV stores these values so you can reference them anywhere in your Dockerfile or application.",
    realLifeExample: {
      title: "🏷️ Labeling Storage Boxes",
      description: "When moving, you label boxes: 'Kitchen', 'Bedroom', 'Books'. ENV lets you label values: 'DATABASE_URL=postgres://...', 'PORT=3000'. Later, you just refer to the label instead of remembering the value."
    },
    codeExample: `FROM node:18-alpine\n\n# Set environment variables\nENV NODE_ENV=production\nENV PORT=3000\nENV APP_NAME=my-cool-app\n\n# Use variables in commands\nRUN echo "Building $APP_NAME on port $PORT"`,
    stepByStep: [
      {
        step: 1,
        title: "Define variables",
        description: "ENV NODE_ENV=production creates a variable called NODE_ENV with the value 'production'."
      },
      {
        step: 2,
        title: "Access with $ sign",
        description: "Use $NODE_ENV to reference the value. It's like using the label instead of writing the value again."
      },
      {
        step: 3,
        title: "Available in your app",
        description: "These variables are also available to your application code at runtime."
      }
    ],
    commonMistake: {
      mistake: "Putting spaces around the equals sign",
      explanation: "It must be ENV KEY=value with NO spaces around the equals sign. ENV KEY = value will fail."
    },
    summary: "ENV stores reusable values — like labeling jars for easy access.",
    quiz: [
      {
        question: "How do you reference an ENV variable?",
        options: [
          "With a # sign: #VARIABLE_NAME",
          "With a $ sign: $VARIABLE_NAME",
          "With an @ sign: @VARIABLE_NAME",
          "You can't reference them"
        ],
        correct: 1,
        explanation: "Use $ followed by the variable name, like $PORT or $NODE_ENV."
      },
      {
        question: "What's wrong with this: ENV NAME = John?",
        options: [
          "Nothing, it's correct",
          "NAME should be lowercase",
          "There are spaces around the equals sign",
          "John needs quotes"
        ],
        correct: 2,
        explanation: "ENV must be KEY=value with NO spaces around the equals sign."
      },
      {
        question: "Are ENV variables available to your application code?",
        options: [
          "No, they're only for the Dockerfile",
          "Only during build time",
          "Only if you use ARG too",
          "Yes, they're available at runtime"
        ],
        correct: 3,
        explanation: "ENV variables are passed to the container and available to your application at runtime."
      }
    ]
  },

  EXPOSE: {
    title: "EXPOSE",
    emoji: "🚪",
    meaning: "Informs Docker that the container listens on specific network ports.",
    simpleExplanation: "EXPOSE tells others which 'door number' your app uses. It's like putting your apartment number on the building directory so visitors know where to find you.",
    whyPeopleUseIt: "Containers run in an isolated network. EXPOSE documents which port your service is available on so others can connect to it.",
    realLifeExample: {
      title: "🏢 Apartment Intercom System",
      description: "An apartment building has many units. When someone visits, they need your apartment number to buzz you. EXPOSE 3000 is like telling visitors: 'I'm in apartment 3000 — press that number to reach me.'"
    },
    codeExample: `FROM node:18-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\n\n# Document that our app uses port 3000\nEXPOSE 3000\n\nCMD ["npm", "start"]`,
    stepByStep: [
      {
        step: 1,
        title: "Declare the port",
        description: "EXPOSE 3000 tells Docker that the container will listen on port 3000."
      },
      {
        step: 2,
        title: "Documentation purpose",
        description: "EXPOSE is primarily documentation. It doesn't actually publish the port."
      },
      {
        step: 3,
        title: "Publish when running",
        description: "Use docker run -p 3000:3000 to actually map the port when starting the container."
      }
    ],
    commonMistake: {
      mistake: "Thinking EXPOSE opens the port",
      explanation: "EXPOSE is just a note. You must use -p or -P flags when running the container to actually make the port accessible."
    },
    summary: "EXPOSE declares which port your app uses — like putting your apartment number on the directory.",
    quiz: [
      {
        question: "Does EXPOSE actually open the port?",
        options: [
          "Yes, it automatically opens it",
          "Sometimes",
          "No, it's just documentation",
          "Only on port 80"
        ],
        correct: 2,
        explanation: "EXPOSE only documents the port. You need to publish it with -p when running the container."
      },
      {
        question: "What is EXPOSE primarily used for?",
        options: [
          "Firewall configuration",
          "Documentation for users and tools",
          "Network encryption",
          "Port forwarding"
        ],
        correct: 1,
        explanation: "EXPOSE serves as documentation, telling users and tools which ports the application uses."
      },
      {
        question: "How do you actually make a port accessible?",
        options: [
          "Just use EXPOSE",
          "Edit the Dockerfile after building",
          "Ports are always accessible",
          "Use -p flag with docker run"
        ],
        correct: 3,
        explanation: "Use docker run -p 3000:3000 to map and publish ports when starting the container."
      }
    ]
  },

  ARG: {
    title: "ARG",
    emoji: "🔧",
    meaning: "Defines build-time variables that users can pass to the builder.",
    simpleExplanation: "ARG creates a blank space you can fill in when building. It's like a form with an empty field — each person who builds can write their own answer.",
    whyPeopleUseIt: "ARG lets you customize builds without changing the Dockerfile. Different environments might need different values, and ARG makes that flexible.",
    realLifeExample: {
      title: "📝 Fill-in-the-Blank Form",
      description: "A party invitation has blanks: 'You're invited to _____'s party at _____ PM'. Each guest fills in their own details. ARG creates similar blanks that get filled during docker build."
    },
    codeExample: `FROM node:18-alpine\n\n# Define build arguments with defaults\nARG NODE_ENV=development\nARG APP_VERSION=1.0.0\n\n# Use the arguments\nRUN echo "Building $APP_VERSION in $NODE_ENV mode"`,
    stepByStep: [
      {
        step: 1,
        title: "Define with defaults",
        description: "ARG NODE_ENV=development creates a variable with 'development' as the default value."
      },
      {
        step: 2,
        title: "Override during build",
        description: "Use --build-arg NODE_ENV=production to change the value when building."
      },
      {
        step: 3,
        title: "Build-time only",
        description: "ARG values only exist during the build process. They disappear after the image is created."
      }
    ],
    commonMistake: {
      mistake: "Expecting ARG values to persist in the container",
      explanation: "ARG is only for build time. If you need values at runtime, use ENV instead. ARG is like a sticky note you throw away after cooking."
    },
    summary: "ARG creates build-time blanks — like a form field filled in during construction.",
    quiz: [
      {
        question: "When do ARG values exist?",
        options: [
          "For the entire container lifetime",
          "Only on weekends",
          "Only during image building",
          "They never expire"
        ],
        correct: 2,
        explanation: "ARG values disappear after the build completes. Use ENV for runtime values."
      },
      {
        question: "What happens if you don't provide a value for ARG?",
        options: [
          "The build fails immediately",
          "It uses the default value if one is set",
          "It creates an empty variable",
          "It asks you for input"
        ],
        correct: 1,
        explanation: "If ARG has a default value, it uses that. If not, the variable remains empty."
      },
      {
        question: "How do you pass a value to an ARG during build?",
        options: [
          "Using --env flag",
          "Using --arg flag",
          "ARG values can't be passed",
          "Using --build-arg flag"
        ],
        correct: 3,
        explanation: "Use docker build --build-arg NAME=value to pass values to ARG variables."
      }
    ]
  },

  VOLUME: {
    title: "VOLUME",
    emoji: "💾",
    meaning: "Creates a mount point for persisting data outside the container.",
    simpleExplanation: "VOLUME marks a folder as special — its contents survive even if the container is deleted. It's like a fireproof safe that protects your important documents.",
    whyPeopleUseIt: "Containers are temporary by nature. VOLUME ensures your important data (databases, logs, user files) isn't lost when containers are replaced or updated.",
    realLifeExample: {
      title: "🔥 Fireproof Safe for Valuables",
      description: "You keep passports and important documents in a fireproof safe. If your house burns down, the safe and its contents survive. VOLUME creates that same protection for your container's important data."
    },
    codeExample: `FROM node:18-alpine\nWORKDIR /app\n\n# Create persistent volumes\nVOLUME /app/data\nVOLUME /app/logs\n\n# Files written here survive container deletion\nCOPY . .\nCMD ["node", "server.js"]`,
    stepByStep: [
      {
        step: 1,
        title: "Mark the folder",
        description: "VOLUME /app/data tells Docker that this folder contains important data that should persist."
      },
      {
        step: 2,
        title: "Data survives",
        description: "Even if you delete the container, data in VOLUME folders remains safe on the host system."
      },
      {
        step: 3,
        title: "Multiple volumes",
        description: "You can create multiple VOLUME paths — each one is protected independently."
      }
    ],
    commonMistake: {
      mistake: "Not specifying where data is stored on the host",
      explanation: "If you don't use -v when running the container, Docker chooses a random location. Always specify the host path for important data."
    },
    summary: "VOLUME protects important data from being deleted — like a fireproof safe.",
    quiz: [
      {
        question: "What happens to VOLUME data when you delete the container?",
        options: [
          "It's permanently deleted",
          "It shrinks in size",
          "It survives and remains on the host",
          "It moves to another computer"
        ],
        correct: 2,
        explanation: "VOLUME data is designed to persist even when containers are removed."
      },
      {
        question: "Where is VOLUME data stored by default?",
        options: [
          "Inside the container only",
          "In cloud storage",
          "Docker chooses a location on the host",
          "Nowhere, it's virtual"
        ],
        correct: 2,
        explanation: "If you don't specify a host path, Docker automatically creates a storage location on the host."
      },
      {
        question: "Why would you use VOLUME?",
        options: [
          "To make the container faster",
          "To reduce image size",
          "To persist important data like databases",
          "To install software"
        ],
        correct: 2,
        explanation: "VOLUME is used for data that needs to survive container deletion, like database files."
      }
    ]
  },

  USER: {
    title: "USER",
    emoji: "👤",
    meaning: "Sets the user for running the container processes.",
    simpleExplanation: "By default, containers run as root (full power). USER switches to a regular account for safety — like switching from an admin account to a guest account.",
    whyPeopleUseIt: "Running as root is dangerous. If your app gets compromised, attackers have full access. USER limits damage by running with restricted permissions.",
    realLifeExample: {
      title: "🏨 Hotel Key Card System",
      description: "Hotel staff have master keys (root access) to all rooms. Guests only get a key to their room (limited access). USER is like giving your app a guest key instead of the master key — much safer for everyone."
    },
    codeExample: `FROM node:18-alpine\n\n# Create a non-root user\nRUN addgroup -g 1001 -S nodejs\nRUN adduser -S nodejs -u 1001\n\n# Switch to the new user\nUSER nodejs\n\nWORKDIR /app\nCOPY --chown=nodejs:nodejs . .\nCMD ["node", "server.js"]`,
    stepByStep: [
      {
        step: 1,
        title: "Create the user",
        description: "First, create a new user account with limited permissions using RUN."
      },
      {
        step: 2,
        title: "Switch users",
        description: "USER nodejs tells Docker to run all following commands as this limited user."
      },
      {
        step: 3,
        title: "Set file ownership",
        description: "Use --chown=nodejs:nodejs with COPY to ensure the new user can access the files."
      }
    ],
    commonMistake: {
      mistake: "Using USER before creating the user account",
      explanation: "You can't switch to a user that doesn't exist. Always create the user with RUN first."
    },
    summary: "USER switches to a safer account — like using a guest key instead of the master key.",
    quiz: [
      {
        question: "Why is using USER important?",
        options: [
          "It makes the container faster",
          "It improves security by limiting permissions",
          "It's required by law",
          "It adds more features"
        ],
        correct: 1,
        explanation: "Running as a non-root user reduces the risk if your application is compromised."
      },
      {
        question: "What user does a container run as by default?",
        options: [
          "A regular user",
          "Nobody",
          "Root (full administrator)",
          "The current logged-in user"
        ],
        correct: 2,
        explanation: "By default, containers run as the root user, which has full system access. USER helps reduce this risk."
      },
      {
        question: "What must you do before using USER?",
        options: [
          "Set WORKDIR",
          "Use ENTRYPOINT",
          "Install Docker",
          "Create the user account with RUN"
        ],
        correct: 3,
        explanation: "You must create the user with RUN before you can switch to it with USER."
      }
    ]
  },

  LABEL: {
    title: "LABEL",
    emoji: "🏷️",
    meaning: "Adds metadata labels to your image.",
    simpleExplanation: "LABEL puts information stickers on your image — who made it, what version, what it does. It's like the nutrition facts label on food packaging.",
    whyPeopleUseIt: "Labels help organize images and provide important information to users. They're used by tools, registries, and other developers to understand your image.",
    realLifeExample: {
      title: "🛒 Food Package Labels",
      description: "Food packages have labels: 'Chicken Soup', 'Made by Campbell', 'Best before 2025', 'Serves 2'. LABEL adds similar information to your container image so everyone knows what's inside."
    },
    codeExample: `FROM node:18-alpine\n\n# Add descriptive labels\nLABEL version="1.0.0"\nLABEL description="My web application"\nLABEL maintainer="john@example.com"\nLABEL org.opencontainers.image.source="https://github.com/john/app"`,
    stepByStep: [
      {
        step: 1,
        title: "Key and value",
        description: "Each LABEL has a key (like 'version') and a value (like '1.0.0')."
      },
      {
        step: 2,
        title: "Multiple labels",
        description: "You can add as many labels as you need. They're just metadata tags."
      },
      {
        step: 3,
        title: "Inspectable",
        description: "Anyone can see your labels using docker inspect on your image."
      }
    ],
    commonMistake: {
      mistake: "Using spaces in values without quotes",
      explanation: "If your value contains spaces, wrap it in quotes: LABEL description=\"my cool app\"."
    },
    summary: "LABEL adds information tags to your image — like nutrition facts on food.",
    quiz: [
      {
        question: "What is LABEL used for?",
        options: [
          "Installing packages",
          "Adding metadata and documentation to images",
          "Creating users",
          "Starting applications"
        ],
        correct: 1,
        explanation: "LABEL adds descriptive metadata like version numbers, maintainers, and descriptions."
      },
      {
        question: "How do you add a LABEL with spaces in the value?",
        options: [
          "Use spaces: LABEL desc=my app",
          "Use underscores: LABEL desc=my_app",
          'Use quotes: LABEL desc="my app"',
          "You can't use spaces"
        ],
        correct: 2,
        explanation: "Wrap values containing spaces in quotes: LABEL description=\"my cool app\"."
      },
      {
        question: "How can others see your LABEL information?",
        options: [
          "It's visible in the container logs",
          "It shows on the Docker Hub page only",
          "Using docker inspect command",
          "LABELs are private"
        ],
        correct: 2,
        explanation: "Anyone with access to the image can view labels using docker inspect."
      }
    ]
  },

  HEALTHCHECK: {
    title: "HEALTHCHECK",
    emoji: "❤️",
    meaning: "Tells Docker how to test if your container is working correctly.",
    simpleExplanation: "HEALTHCHECK regularly monitors your app's health — like a heartbeat monitor in a hospital. It alerts you if something goes wrong.",
    whyPeopleUseIt: "Apps can crash without obvious signs. HEALTHCHECK automatically tests your service and reports its status, helping you catch problems early.",
    realLifeExample: {
      title: "🏥 Hospital Heart Monitor",
      description: "Patients in hospitals wear heart monitors that beep regularly. The beep means 'everything is normal'. If the beeping stops, nurses know there's a problem. HEALTHCHECK does the same for your container — regular check-ins to confirm it's alive."
    },
    codeExample: `FROM node:18-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\n\n# Add health check\nHEALTHCHECK --interval=30s --timeout=3s --retries=3 \\\n  CMD curl -f http://localhost:3000/health || exit 1\n\nCMD ["node", "server.js"]`,
    stepByStep: [
      {
        step: 1,
        title: "Set the interval",
        description: "--interval=30s means check every 30 seconds. Adjust based on how critical your app is."
      },
      {
        step: 2,
        title: "Define the test",
        description: "CMD curl -f http://localhost:3000/health tests if your health endpoint responds."
      },
      {
        step: 3,
        title: "Handle failures",
        description: "--retries=3 means Docker will try 3 times before marking the container as unhealthy."
      }
    ],
    commonMistake: {
      mistake: "Checking too frequently",
      explanation: "Every second is too often and wastes resources. 30 seconds is usually sufficient for most applications."
    },
    summary: "HEALTHCHECK monitors your app's health — like a hospital heartbeat monitor.",
    quiz: [
      {
        question: "What does HEALTHCHECK do?",
        options: [
          "Installs health software",
          "Regularly tests if your app is working correctly",
          "Makes your app faster",
          "Creates health certificates"
        ],
        correct: 1,
        explanation: "HEALTHCHECK runs periodic tests to verify your application is functioning properly."
      },
      {
        question: "What interval should you use for HEALTHCHECK?",
        options: [
          "Every second",
          "Once per hour",
          "30 seconds is usually fine",
          "Never check"
        ],
        correct: 2,
        explanation: "30 seconds is reasonable for most apps. Checking too often wastes resources."
      },
      {
        question: "What happens when a HEALTHCHECK fails?",
        options: [
          "The container restarts automatically",
          "Docker stops working",
          "Nothing, it's just a warning",
          "The container is marked as unhealthy"
        ],
        correct: 3,
        explanation: "Docker marks the container as 'unhealthy' in its status, helping orchestration tools make decisions."
      }
    ]
  },

  ONBUILD: {
    title: "ONBUILD",
    emoji: "🔮",
    meaning: "Stores commands that will run when the image is used as a base for another build.",
    simpleExplanation: "ONBUILD is like leaving instructions for the next person. The commands don't run in your build — they run when someone uses your image as their starting point.",
    whyPeopleUseIt: "When creating base images for others, ONBUILD automatically performs setup tasks. It ensures important steps aren't forgotten by downstream users.",
    realLifeExample: {
      title: "📋 Recipe Starter Kit",
      description: "You create a meal prep kit with a note: 'Before cooking, preheat oven to 350°F'. That note is an ONBUILD instruction — it runs when the next chef uses your kit, not when you prepared it."
    },
    codeExample: `FROM node:18-alpine\n\n# These commands run when others use this image\nONBUILD COPY package*.json ./\nONBUILD RUN npm install\nONBUILD COPY . .\n\n# This image is meant to be extended\nLABEL type=base-image`,
    stepByStep: [
      {
        step: 1,
        title: "Register triggers",
        description: "ONBUILD commands are stored but not executed in this build."
      },
      {
        step: 2,
        title: "Execute in child builds",
        description: "When someone writes FROM your-image, your ONBUILD commands run immediately after FROM."
      },
      {
        step: 3,
        title: "Invisible helpers",
        description: "Downstream users might not even know these commands exist — they just work automatically."
      }
    ],
    commonMistake: {
      mistake: "Expecting ONBUILD to run in your own build",
      explanation: "ONBUILD is ONLY for child images. Your own build doesn't execute them."
    },
    summary: "ONBUILD stores instructions that run when others use your image — like leaving a note for the next chef.",
    quiz: [
      {
        question: "When do ONBUILD commands execute?",
        options: [
          "Immediately in your build",
          "When the container starts",
          "When someone uses your image as their base",
          "Never"
        ],
        correct: 2,
        explanation: "ONBUILD triggers only fire when another Dockerfile uses FROM your-image."
      },
      {
        question: "Do ONBUILD commands run in your own Dockerfile build?",
        options: [
          "Yes, they run immediately",
          "No, they only run in child builds",
          "Sometimes",
          "Only if you add --onbuild flag"
        ],
        correct: 1,
        explanation: "ONBUILD commands are stored and only execute when your image is used as a base by another Dockerfile."
      },
      {
        question: "What is ONBUILD commonly used for?",
        options: [
          "Running background services",
          "Monitoring container health",
          "Creating base images that auto-configure child projects",
          "Setting environment variables"
        ],
        correct: 2,
        explanation: "ONBUILD is perfect for base images that need to automatically set up files or install dependencies in child images."
      }
    ]
  },

  STOPSIGNAL: {
    title: "STOPSIGNAL",
    emoji: "🛑",
    meaning: "Sets the system call signal used to stop the container.",
    simpleExplanation: "STOPSIGNAL tells Docker how to politely ask your app to stop — like tapping someone on the shoulder instead of pushing them out the door.",
    whyPeopleUseIt: "Apps need time to save data and close connections before shutting down. STOPSIGNAL lets you choose the right 'stop' method for your application.",
    realLifeExample: {
      title: "🏪 Closing a Store Properly",
      description: "At closing time, you don't just cut the power. You finish with customers, close the register, lock up, THEN turn off lights. STOPSIGNAL gives your app time to close gracefully instead of crashing abruptly."
    },
    codeExample: `FROM node:18-alpine\nWORKDIR /app\nCOPY . .\n\n# Use SIGTERM for graceful shutdown\nSTOPSIGNAL SIGTERM\n\nCMD ["node", "server.js"]`,
    stepByStep: [
      {
        step: 1,
        title: "Choose the signal",
        description: "SIGTERM is the most common choice — it politely requests the app to stop."
      },
      {
        step: 2,
        title: "App handles it",
        description: "Your app should listen for this signal and perform cleanup (save data, close connections)."
      },
      {
        step: 3,
        title: "Avoid SIGKILL",
        description: "SIGKILL forces immediate termination without cleanup. Use only as a last resort."
      }
    ],
    commonMistake: {
      mistake: "Not handling the stop signal in your application",
      explanation: "If your app doesn't listen for the STOPSIGNAL, it won't shut down gracefully. Make sure your code handles the signal."
    },
    summary: "STOPSIGNAL politely asks your app to stop — like closing a store properly instead of cutting power.",
    quiz: [
      {
        question: "What is the most common STOPSIGNAL?",
        options: [
          "SIGKILL",
          "SIGTERM",
          "SIGSTOP",
          "SIGINT"
        ],
        correct: 1,
        explanation: "SIGTERM is the standard polite signal that gives apps time to shut down gracefully."
      },
      {
        question: "What's the difference between SIGTERM and SIGKILL?",
        options: [
          "They're exactly the same",
          "SIGKILL is more polite",
          "SIGTERM allows cleanup, SIGKILL forces immediate stop",
          "SIGTERM is for Windows only"
        ],
        correct: 2,
        explanation: "SIGTERM sends a polite request allowing the app to save data. SIGKILL forces an immediate stop without cleanup."
      },
      {
        question: "Why should your app handle STOPSIGNAL?",
        options: [
          "To run faster",
          "It's required by Docker Hub",
          "To change the container's name",
          "To save data and close connections before stopping"
        ],
        correct: 3,
        explanation: "Handling STOPSIGNAL lets your app gracefully shut down, saving data and closing connections properly."
      }
    ]
  },

  SHELL: {
    title: "SHELL",
    emoji: "🐚",
    meaning: "Overrides the default shell used for RUN commands.",
    simpleExplanation: "Different systems speak different command languages. SHELL specifies which 'language' your RUN commands are written in.",
    whyPeopleUseIt: "Windows containers need PowerShell, Linux containers use bash or sh. SHELL ensures your commands are understood in the right language.",
    realLifeExample: {
      title: "🗣️ Choosing a Language for Instructions",
      description: "You're giving cooking instructions to international chefs. SHELL is like saying 'I'll give instructions in English' so everyone understands. /bin/bash is like English — widely understood on Linux."
    },
    codeExample: `FROM node:18-alpine\n\n# Set shell to bash\nSHELL ["/bin/bash", "-c"]\n\n# Now RUN commands use bash\nRUN echo "Hello from bash"\nRUN npm install`,
    stepByStep: [
      {
        step: 1,
        title: "Choose the shell",
        description: "SHELL [\"/bin/bash\", \"-c\"] tells Docker to use bash for interpreting RUN commands."
      },
      {
        step: 2,
        title: "The -c flag",
        description: "-c means 'the next argument is a command to execute'. It's standard for most shells."
      },
      {
        step: 3,
        title: "All RUNs affected",
        description: "Every RUN after SHELL uses the specified shell until you change it again."
      }
    ],
    commonMistake: {
      mistake: "Changing SHELL unnecessarily",
      explanation: "The default shell (sh on Linux) works for most cases. Only change it if you need bash-specific features or are building Windows containers."
    },
    summary: "SHELL chooses which command language to use — like choosing English or French for instructions.",
    quiz: [
      {
        question: "What is the default shell on Linux containers?",
        options: [
          "/bin/bash",
          "/bin/sh",
          "PowerShell",
          "cmd.exe"
        ],
        correct: 1,
        explanation: "Most Linux containers default to /bin/sh, a lightweight shell."
      },
      {
        question: "What does the -c flag mean in SHELL ['/bin/bash', '-c']?",
        options: [
          "Create a new container",
          "The next argument is a command to execute",
          "Clean the shell",
          "Check for errors"
        ],
        correct: 1,
        explanation: "The -c flag tells the shell to interpret the following string as a command."
      },
      {
        question: "When would you need to change the SHELL?",
        options: [
          "Never, it can't be changed",
          "To change the container's color",
          "When building Windows containers or needing bash features",
          "Only on weekends"
        ],
        correct: 2,
        explanation: "Change SHELL when using Windows containers (PowerShell) or when you need bash-specific features."
      }
    ]
  },

  MAINTAINER: {
    title: "MAINTAINER",
    emoji: "👤",
    meaning: "Deprecated instruction for specifying the author of the image.",
    simpleExplanation: "MAINTAINER was the old way to sign your work — like an artist's signature on a painting. It's now replaced by the more flexible LABEL instruction.",
    whyPeopleUseIt: "Some older projects still use MAINTAINER. While it still works, LABEL is the modern standard for adding author information.",
    realLifeExample: {
      title: "🎨 Old vs. New Signature Styles",
      description: "Old paintings have the artist's name signed directly on the canvas. New paintings have a museum label with artist info, date, and description. MAINTAINER is the old signature. LABEL is the new, more informative museum label."
    },
    codeExample: `FROM node:18-alpine\n\n# Old way (deprecated but still works)\nMAINTAINER John Doe <john@example.com>\n\n# New way (recommended)\nLABEL maintainer="john@example.com"\nLABEL org.opencontainers.image.authors="john@example.com"`,
    stepByStep: [
      {
        step: 1,
        title: "Old format",
        description: "MAINTAINER only stores name and email in a specific format."
      },
      {
        step: 2,
        title: "New format",
        description: "LABEL maintainer is more flexible and can include additional metadata."
      },
      {
        step: 3,
        title: "Both recognized",
        description: "MAINTAINER still works for backward compatibility, but new projects should use LABEL."
      }
    ],
    commonMistake: {
      mistake: "Using MAINTAINER in new Dockerfiles",
      explanation: "MAINTAINER is deprecated. Use LABEL maintainer=\"name\" for new projects."
    },
    summary: "MAINTAINER is the old signature — use LABEL maintainer instead for new projects.",
    quiz: [
      {
        question: "What should you use instead of MAINTAINER?",
        options: [
          "AUTHOR",
          "LABEL maintainer=\"name\"",
          "CREATOR",
          "OWNER"
        ],
        correct: 1,
        explanation: "LABEL maintainer is the modern, recommended way to specify the image author."
      },
      {
        question: "Is MAINTAINER still supported?",
        options: [
          "No, it was removed completely",
          "Only on older Docker versions",
          "Yes, but it's deprecated",
          "Yes, and it's recommended"
        ],
        correct: 2,
        explanation: "MAINTAINER still works for backward compatibility but is deprecated in favor of LABEL."
      },
      {
        question: "What extra information can LABEL provide that MAINTAINER can't?",
        options: [
          "Nothing, they're identical",
          "Container performance stats",
          "Network configuration",
          "Any key-value metadata like version, source, description"
        ],
        correct: 3,
        explanation: "LABEL is flexible and can store any metadata, while MAINTAINER only stores name and email."
      }
    ]
  }
};

export default lessons;