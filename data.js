const mockData = {
    roles: [
        "Machine Learning Engineer",
        "Data Scientist",
        "Data Analyst",
        "AI Engineer",
        "Full Stack Developer",
        "MLOps Engineer"
    ],
    roleSkills: {
        "Machine Learning Engineer": ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "SQL", "Git", "Docker", "AWS", "Mathematics", "Deep Learning"],
        "Data Scientist": ["Python", "R", "SQL", "Machine Learning", "Statistics", "Data Visualization", "Tableau", "Pandas", "NumPy"],
        "Data Analyst": ["SQL", "Excel", "Tableau", "PowerBI", "Python", "Data Cleaning", "Statistics"],
        "AI Engineer": ["Python", "Deep Learning", "NLP", "Computer Vision", "TensorFlow", "PyTorch", "C++", "Cloud Computing"],
        "Full Stack Developer": ["JavaScript", "HTML", "CSS", "React", "Node.js", "Express", "MongoDB", "SQL", "Git", "TypeScript"],
        "MLOps Engineer": ["Python", "Docker", "Kubernetes", "CI/CD", "AWS", "GCP", "Linux", "Jenkins", "GitOps", "Model Deployment"]
    },

    // Unified Skill Data (combines overview, notes, resources, QA, projects)
    skillData: {
        "TensorFlow": {
            overview: {
                importance: "Industry standard framework for building and deploying production-ready machine learning and deep learning models.",
                explanation: "TensorFlow is an open-source library developed by Google. It allows you to build Neural Networks, which are algorithms modeled loosely after the human brain, allowing systems to learn from massive amounts of data.",
                time: "3 Weeks",
                difficulty: "Intermediate",
                useCases: ["Self-driving cars", "Voice assistants", "Recommendation systems"]
            },
            roadmap: [
                "1. Understand basic Tensors and matrix operations",
                "2. Build a simple Sequential model using tf.keras",
                "3. Learn to use callbacks and checkpoints",
                "4. Dive into Convolutional Neural Networks (CNNs)",
                "5. Explore TF Datasets (tf.data) for efficient data loading pipelines"
            ],
            notes: [
                {
                    title: "Tensors vs NumPy Arrays",
                    content: "Tensors are similar to NumPy ndarrays, but with the key difference that Tensors can be backed by accelerator memory (like GPUs). Tensors are immutable; you cannot update the contents of a Tensor, only create a new one."
                },
                {
                    title: "Eager Execution",
                    content: "Eager execution evaluates operations immediately, without building graphs: operations return concrete values instead of constructing a computational graph to run later. This makes TensorFlow easier to debug."
                },
                {
                    title: "Common Mistakes",
                    content: "<strong>1. OOM (Out of Memory):</strong> Trying to load a dataset entirely into RAM instead of using <code>tf.data.Dataset</code> generators.<br><strong>2. Shape Mismatches:</strong> Not keeping track of batch dimensions and spatial dimensions in CNNs."
                }
            ],
            resources: [
                { title: "TensorFlow Official Tutorials", link: "https://www.tensorflow.org/tutorials" },
                { title: "FreeCodeCamp 8-Hour TF Course", link: "https://www.youtube.com/watch?v=tPYj3fFJGjk" },
                { title: "Kaggle Intro to Deep Learning", link: "https://www.kaggle.com/learn/intro-to-deep-learning" }
            ],
            projects: [
                "Image Classification (CIFAR-10) using CNNs",
                "Sentiment Analysis on Movie Reviews using LSTMs"
            ],
            interviewQA: [
                { q: "What is a Tensor?", answer: "A multi-dimensional array of elements of a single data type. It is the fundamental data structure in TensorFlow." },
                { q: "Explain the difference between tf.constant and tf.Variable.", answer: "<code>tf.constant</code> creates an immutable tensor. <code>tf.Variable</code> creates a mutable tensor whose value can be changed by operations like <code>assign</code>, which is necessary for model weights that update during training." }
            ]
        },
        "Python": {
            overview: {
                importance: "The lingua franca of Data Science, AI, and backend web development.",
                explanation: "Python is a high-level programming language known for its easy-to-read syntax. It acts as the glue that connects data, models, and web servers.",
                time: "2 Weeks",
                difficulty: "Beginner",
                useCases: ["Backend APIs", "Data Analysis", "Automation Scripts", "Machine Learning pipelines"]
            },
            roadmap: [
                "1. Learn basic syntax, variables, and data structures (lists, dicts, sets)",
                "2. Understand Control Flow and Functions",
                "3. Master Object-Oriented Programming (OOP) concepts",
                "4. Master file handling and exception handling",
                "5. Start using external libraries via pip (requests, numpy)"
            ],
            notes: [
                {
                    title: "List Comprehensions",
                    content: "A concise way to create lists. Syntax: <code>[expression for item in iterable if condition]</code>. Example: <code>[x**2 for x in range(10) if x%2==0]</code>."
                },
                {
                    title: "Generators and Yield",
                    content: "Generators use <code>yield</code> to produce a sequence of values lazily, pausing execution and saving state. This is highly memory efficient compared to returning massive lists."
                },
                {
                    title: "Global Interpreter Lock (GIL)",
                    content: "A mutex that protects access to Python objects, preventing multiple native threads from executing Python bytecodes at once in CPython. This is why multi-threading in Python doesn't give performance gains for CPU-bound tasks."
                }
            ],
            resources: [
                { title: "Automate the Boring Stuff with Python", link: "https://automatetheboringstuff.com/" },
                { title: "Corey Schafer Tutorials", link: "https://www.youtube.com/user/schafer5" },
                { title: "HackerRank Python Practice", link: "https://www.hackerrank.com/domains/python" }
            ],
            projects: [
                "Web Scraper for Job Postings using BeautifulSoup",
                "CLI To-Do List App with SQLite backend"
            ],
            interviewQA: [
                { q: "What is the difference between list and tuple?", answer: "Lists are mutable (can be changed after creation), while tuples are immutable (cannot be changed)." },
                { q: "Explain decorators.", answer: "A decorator is a design pattern in Python that allows a user to add new functionality to an existing object without modifying its structure. They are usually called before the definition of a function using the <code>@</code> symbol." }
            ]
        },
        "SQL": {
            overview: {
                importance: "Essential for data manipulation and working with relational databases.",
                explanation: "SQL (Structured Query Language) is used to communicate with databases. It allows you to query, insert, update, and modify structured data effectively.",
                time: "2 Weeks",
                difficulty: "Beginner",
                useCases: ["Data Analysis", "Backend Services", "Business Intelligence Reporting"]
            },
            roadmap: [
                "1. Basic querying (SELECT, WHERE, ORDER BY, LIMIT)",
                "2. Aggregation functions (COUNT, SUM, AVG, GROUP BY)",
                "3. Master table JOINS (INNER, LEFT, RIGHT)",
                "4. Advanced concepts (Subqueries, Window functions)",
                "5. Database design and normalization rules"
            ],
            notes: [
                {
                    title: "Types of Joins",
                    content: "<strong>INNER:</strong> Returns matching rows in both tables. <br><strong>LEFT:</strong> All rows from the left table + matches from the right. <br><strong>RIGHT:</strong> All rows from the right table + matches from the left. <br><strong>FULL OUTER:</strong> All rows from both tables."
                },
                {
                    title: "Window Functions",
                    content: "Perform calculations across a set of table rows that are related to the current row, without collapsing the rows like GROUP BY does. E.g., <code>ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC)</code>."
                },
                {
                    title: "WHERE vs HAVING",
                    content: "<code>WHERE</code> filters rows before aggregation. <code>HAVING</code> filters rows after aggregation (i.e., after GROUP BY)."
                }
            ],
            resources: [
                { title: "W3Schools SQL", link: "https://www.w3schools.com/sql/" },
                { title: "Mode SQL Tutorial", link: "https://mode.com/sql-tutorial/" },
                { title: "LeetCode Database Questions", link: "https://leetcode.com/problemset/database/" }
            ],
            projects: [
                "Design a Library Management Database Schema",
                "Write complex analytical queries on Kaggle Sales Datasets"
            ],
            interviewQA: [
                { q: "Explain Primary Key vs Foreign Key.", answer: "A Primary Key uniquely identifies a record in a table. A Foreign Key is a field in one table that uniquely identifies a row of another table, establishing a relationship." },
                { q: "What is an index in SQL?", answer: "An index is a performance optimization tool that allows the database engine to find and retrieve specific rows much faster than scanning the entire table." }
            ]
        },
        "React": {
            overview: {
                importance: "The most popular library for building user interfaces.",
                explanation: "React lets you build UIs out of individual pieces called components. It handles the view layer for web and mobile apps efficiently using a virtual DOM.",
                time: "4 Weeks",
                difficulty: "Intermediate",
                useCases: ["Single Page Applications (SPAs)", "Dashboards", "Interactive forms"]
            },
            roadmap: [
                "1. Master HTML/CSS/JS fundamentals (ES6+)",
                "2. Learn JSX and basic component structure",
                "3. Understand State, Props, and Event Handling",
                "4. Dive deep into hooks (useState, useEffect, useContext)",
                "5. Learn routing (React Router) and state management (Redux/Zustand)"
            ],
            notes: [
                {
                    title: "Virtual DOM",
                    content: "React creates an in-memory data-structure cache, computes the resulting differences, and then updates the browser's displayed DOM efficiently. This process is called reconciliation."
                },
                {
                    title: "Hooks: useState vs useEffect",
                    content: "<code>useState</code> is used to manage local component state. <code>useEffect</code> lets you perform side effects in function components (like data fetching, subscriptions, or manually changing the DOM)."
                }
            ],
            resources: [
                { title: "React Official Docs", link: "https://react.dev/learn" },
                { title: "Codevolution React Course", link: "https://www.youtube.com/playlist?list=PLC3y8-r4AwJUFS4CQmi5s1hU50g1lEw5G" }
            ],
            projects: [
                "To-Do App with LocalStorage",
                "Weather Dashboard using a Public REST API"
            ],
            interviewQA: [
                { q: "What is the Virtual DOM?", answer: "A lightweight copy of the actual DOM in memory. React uses it to diff changes and only update the necessary parts of the real DOM, improving performance." },
                { q: "What are props?", answer: "Props (short for properties) are a way of passing data from parent to child components. They are read-only." }
            ]
        },
        "default": {
            overview: {
                importance: "A crucial skill for your target role.",
                explanation: "A fundamental concept that enables building robust and scalable applications.",
                time: "2 Weeks",
                difficulty: "Beginner to Intermediate",
                useCases: ["Industry standard workflows"]
            },
            roadmap: [
                "1. Read the official documentation",
                "2. Watch introductory crash courses on YouTube",
                "3. Build small proof-of-concept projects",
                "4. Master advanced concepts and edge cases",
                "5. Review common interview questions for this technology"
            ],
            notes: [
                {
                    title: "Core Concepts",
                    content: "Understand the fundamental architecture and design patterns associated with this technology. Focus on how it solves specific industry problems compared to alternatives."
                },
                {
                    title: "Best Practices",
                    content: "Always follow standard conventions, use version control, and write clean, modular code. Test thoroughly."
                }
            ],
            resources: [
                { title: "Search Documentation", link: "https://google.com" },
                { title: "YouTube Tutorials", link: "https://youtube.com" }
            ],
            projects: [
                "Hello World integration",
                "Basic CRUD application"
            ],
            interviewQA: [
                { q: "Explain the core architecture of this technology.", answer: "It is designed to solve specific problems by doing things efficiently." },
                { q: "What are its main advantages?", answer: "Scalability, community support, and performance." }
            ]
        }
    },

    // Role-Specific Interview Preparation
    interviewQuestions: {
        "Machine Learning Engineer": [
            { q: "Explain the Bias-Variance Tradeoff.", tip: "Crucial concept.", answer: "High bias causes underfitting (model is too simple). High variance causes overfitting (model memorizes training data but fails on new data). The goal is minimizing total error." },
            { q: "How do you handle imbalanced datasets?", tip: "Mention multiple approaches.", answer: "Use techniques like SMOTE for oversampling, undersampling the majority class, adjusting class weights in the loss function, or using anomaly detection models." },
            { q: "Explain Gradient Descent.", tip: "Optimization algorithm.", answer: "It's an optimization algorithm used to minimize the cost function by iteratively moving in the direction of steepest descent as defined by the negative of the gradient." },
            { q: "What is the vanishing gradient problem?", tip: "Deep networks issue.", answer: "In deep networks, gradients can become extremely small as they are backpropagated, causing early layers to train very slowly. Solutions include ReLu activations and Batch Normalization." }
        ],
        "Data Scientist": [
            { q: "What is a p-value?", tip: "Statistics fundamental.", answer: "The probability of obtaining test results at least as extreme as the results actually observed, under the assumption that the null hypothesis is correct." },
            { q: "Explain Cross-Validation.", tip: "Model evaluation.", answer: "A resampling procedure used to evaluate ML models on a limited data sample. K-Fold is the most common, where data is split into K chunks and trained K times." },
            { q: "How do you treat missing values?", tip: "Data cleaning.", answer: "Options include dropping rows/columns, imputing with mean/median/mode, or using predictive models to estimate the missing values." }
        ],
        "Data Analyst": [
            { q: "What is the difference between an INNER JOIN and a LEFT JOIN?", tip: "SQL basics.", answer: "INNER JOIN returns only matching rows. LEFT JOIN returns all rows from the left table and matched rows from the right table." },
            { q: "How do you handle outliers?", tip: "Data cleaning.", answer: "Identify them using Z-scores or IQR. Then decide to drop them, cap them, or apply transformations like log scale depending on the context." },
            { q: "What is a dashboard?", tip: "Visualization.", answer: "A visual display of the most important information needed to achieve one or more objectives, consolidated and arranged on a single screen." }
        ],
        "Full Stack Developer": [
            { q: "What is CORS?", tip: "Security concept.", answer: "Cross-Origin Resource Sharing is a mechanism that allows restricted resources on a web page to be requested from another domain outside the domain from which the first resource was served." },
            { q: "Explain RESTful API principles.", tip: "Backend architecture.", answer: "Statelessness, client-server architecture, cacheability, uniform interface (using standard HTTP methods like GET, POST, PUT, DELETE), and layered system." },
            { q: "How does the event loop work in JavaScript?", tip: "JS concurrency.", answer: "JavaScript is single-threaded. The event loop continuously checks the call stack and the task queue, pushing callbacks from the queue to the stack when the stack is empty." }
        ],
        "AI Engineer": [
            { q: "What are Transformer models?", tip: "NLP breakthrough.", answer: "Deep learning architecture relying entirely on self-attention mechanisms to compute representations of its input and output, used in models like BERT and GPT." },
            { q: "Explain transfer learning.", tip: "Efficiency.", answer: "Taking a model trained on a large dataset for one task and fine-tuning it on a smaller dataset for a related task." }
        ],
        "MLOps Engineer": [
            { q: "What is Model Drift?", tip: "Production issue.", answer: "The degradation of model performance over time due to changes in the underlying data distribution (data drift) or the relationship between variables (concept drift)." },
            { q: "How do you deploy a ML model using Docker?", tip: "Containerization.", answer: "Create a Dockerfile containing the OS, dependencies (requirements.txt), model artifacts, and an inference script (like FastAPI). Build the image and run the container exposing the API port." }
        ]
    },

    // Study Plans
    studyPlans: {
        "7-day": [
            "<strong>Day 1:</strong> Review foundational concepts of top missing skills.",
            "<strong>Day 2:</strong> Solve 5 easy and 2 medium LeetCode problems.",
            "<strong>Day 3:</strong> Revise core SQL commands and join types.",
            "<strong>Day 4:</strong> Do a mock technical interview (use Mock Generator).",
            "<strong>Day 5:</strong> Review HR questions and prepare STAR stories.",
            "<strong>Day 6:</strong> Build a mini-project integrating your missing skills.",
            "<strong>Day 7:</strong> Final revision of notes and resume walkthrough."
        ],
        "30-day": [
            "<strong>Week 1:</strong> Focus purely on your biggest missing technical skill. Follow the roadmap.",
            "<strong>Week 2:</strong> Deep dive into DSA. Arrays, Strings, Linked Lists, and Trees. Do 2 problems daily.",
            "<strong>Week 3:</strong> Advanced Concepts & System Design basics. Start a complex project.",
            "<strong>Week 4:</strong> Interview prep week. Behavioral questions, mock interviews, SQL, and Aptitude."
        ],
        "90-day": [
            "<strong>Month 1 (Skill Acquisition):</strong> Master missing skills through courses and documentation. Build small utility scripts.",
            "<strong>Month 2 (Project Building & DSA):</strong> Build 2 advanced projects for your portfolio. Consistent LeetCode practice (Graph, DP).",
            "<strong>Month 3 (Interview Mastery):</strong> Apply to jobs, network on LinkedIn, give weekly mock interviews, perfect your behavioral stories."
        ]
    }
};
