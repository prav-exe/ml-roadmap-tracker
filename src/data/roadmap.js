export const STAGES = [
  {
    id: 'math',
    title: 'Math Foundation',
    icon: 'Calculator',
    color: 'from-blue-500 to-indigo-600',
    colorLight: 'bg-blue-50 border-blue-200 text-blue-700',
    description: 'Build the mathematical foundation for ML',
    topics: [
      {
        id: 'math-linalg',
        title: 'Linear Algebra',
        description: 'Vectors, matrices, eigenvalues, transformations',
        resources: [
          {
            id: 'math-linalg-3b1b',
            title: '3Blue1Brown — Essence of Linear Algebra',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '3 hours',
            url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
          },
          {
            id: 'math-linalg-khan',
            title: 'Khan Academy — Linear Algebra',
            type: 'Course',
            difficulty: 'Beginner',
            time: '10 hours',
            url: 'https://www.khanacademy.org/math/linear-algebra',
          },
        ],
      },
      {
        id: 'math-calc',
        title: 'Calculus',
        description: 'Derivatives, integrals, gradients, chain rule',
        resources: [
          {
            id: 'math-calc-3b1b',
            title: '3Blue1Brown — Essence of Calculus',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '3 hours',
            url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr',
          },
        ],
      },
      {
        id: 'math-prob',
        title: 'Probability',
        description: 'Probability distributions, Bayes theorem, conditional probability',
        resources: [
          {
            id: 'math-prob-statquest',
            title: 'StatQuest — Probability Fundamentals',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '2 hours',
            url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9',
          },
        ],
      },
      {
        id: 'math-stats',
        title: 'Statistics',
        description: 'Distributions, hypothesis testing, regression basics',
        resources: [
          {
            id: 'math-stats-statquest',
            title: 'StatQuest — Statistics Fundamentals',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '4 hours',
            url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9',
          },
          {
            id: 'math-stats-book',
            title: 'Mathematics for Machine Learning (Book)',
            type: 'Book',
            difficulty: 'Intermediate',
            time: '20 hours',
            url: 'https://mml-book.github.io/',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'What is the dot product of [1,2,3] and [4,5,6]?',
        options: ['15', '32', '21', '27'],
        answer: 1,
      },
      {
        question: 'What does the derivative of a function represent?',
        options: ['Area under curve', 'Rate of change', 'Maximum value', 'Sum of values'],
        answer: 1,
      },
      {
        question: 'What is Bayes\' Theorem used for?',
        options: ['Matrix multiplication', 'Updating probability with evidence', 'Finding eigenvalues', 'Computing integrals'],
        answer: 1,
      },
      {
        question: 'What is the standard deviation a measure of?',
        options: ['Central tendency', 'Spread/dispersion', 'Correlation', 'Causation'],
        answer: 1,
      },
      {
        question: 'An identity matrix multiplied by any matrix A gives:',
        options: ['Zero matrix', 'Identity matrix', 'Matrix A', 'Transpose of A'],
        answer: 2,
      },
    ],
  },
  {
    id: 'coding',
    title: 'ML Coding Toolkit',
    icon: 'Code',
    color: 'from-green-500 to-emerald-600',
    colorLight: 'bg-green-50 border-green-200 text-green-700',
    description: 'Master the tools and libraries for ML development',
    topics: [
      {
        id: 'coding-jupyter',
        title: 'Jupyter Notebooks',
        description: 'Interactive computing environment',
        resources: [
          {
            id: 'coding-jupyter-intro',
            title: 'Jupyter Notebook Tutorial for Beginners',
            type: 'Docs',
            difficulty: 'Beginner',
            time: '1 hour',
            url: 'https://jupyter.org/try',
          },
        ],
      },
      {
        id: 'coding-python',
        title: 'Python Basics',
        description: 'Core Python for data science and ML',
        resources: [
          {
            id: 'coding-python-fcc',
            title: 'freeCodeCamp — Python for Beginners',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '4 hours',
            url: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
          },
          {
            id: 'coding-python-codecademy',
            title: 'Codecademy — Learn Python',
            type: 'Course',
            difficulty: 'Beginner',
            time: '10 hours',
            url: 'https://www.codecademy.com/learn/learn-python-3',
          },
          {
            id: 'coding-python-kaggle',
            title: 'Kaggle — Learn Python',
            type: 'Course',
            difficulty: 'Beginner',
            time: '5 hours',
            url: 'https://www.kaggle.com/learn/python',
          },
        ],
      },
      {
        id: 'coding-pandas',
        title: 'Pandas',
        description: 'Data manipulation and analysis',
        resources: [
          {
            id: 'coding-pandas-kaggle',
            title: 'Kaggle — Learn Pandas',
            type: 'Course',
            difficulty: 'Beginner',
            time: '4 hours',
            url: 'https://www.kaggle.com/learn/pandas',
          },
          {
            id: 'coding-pandas-datacamp',
            title: 'DataCamp — Pandas Tutorial',
            type: 'Course',
            difficulty: 'Beginner',
            time: '4 hours',
            url: 'https://www.datacamp.com/tutorial/pandas',
          },
        ],
      },
      {
        id: 'coding-numpy',
        title: 'NumPy',
        description: 'Numerical computing with arrays',
        resources: [
          {
            id: 'coding-numpy-docs',
            title: 'NumPy Official Tutorial',
            type: 'Docs',
            difficulty: 'Beginner',
            time: '3 hours',
            url: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
          },
        ],
      },
      {
        id: 'coding-matplotlib',
        title: 'Matplotlib',
        description: 'Data visualization library',
        resources: [
          {
            id: 'coding-matplotlib-docs',
            title: 'Matplotlib Tutorials',
            type: 'Docs',
            difficulty: 'Beginner',
            time: '3 hours',
            url: 'https://matplotlib.org/stable/tutorials/index.html',
          },
        ],
      },
      {
        id: 'coding-sklearn',
        title: 'Scikit-Learn',
        description: 'Machine learning library for classical algorithms',
        resources: [
          {
            id: 'coding-sklearn-kaggle',
            title: 'Kaggle — Intro to Machine Learning',
            type: 'Course',
            difficulty: 'Beginner',
            time: '3 hours',
            url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
          },
        ],
      },
      {
        id: 'coding-tensorflow',
        title: 'TensorFlow',
        description: 'Deep learning framework by Google',
        resources: [
          {
            id: 'coding-tf-docs',
            title: 'TensorFlow Official Tutorials',
            type: 'Docs',
            difficulty: 'Intermediate',
            time: '6 hours',
            url: 'https://www.tensorflow.org/tutorials',
          },
        ],
      },
      {
        id: 'coding-pytorch',
        title: 'PyTorch',
        description: 'Deep learning framework by Meta',
        resources: [
          {
            id: 'coding-pytorch-docs',
            title: 'Official PyTorch Tutorials',
            type: 'Docs',
            difficulty: 'Intermediate',
            time: '6 hours',
            url: 'https://pytorch.org/tutorials/',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Which library is used for data manipulation in Python?',
        options: ['Matplotlib', 'Pandas', 'Flask', 'Requests'],
        answer: 1,
      },
      {
        question: 'What does NumPy primarily provide?',
        options: ['Web scraping', 'N-dimensional arrays', 'Database ORM', 'GUI framework'],
        answer: 1,
      },
      {
        question: 'Which is NOT a deep learning framework?',
        options: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'Keras'],
        answer: 2,
      },
      {
        question: 'Jupyter Notebooks support which format?',
        options: ['.py only', '.ipynb', '.exe', '.csv'],
        answer: 1,
      },
    ],
  },
  {
    id: 'courses',
    title: 'Core ML Courses',
    icon: 'GraduationCap',
    color: 'from-purple-500 to-violet-600',
    colorLight: 'bg-purple-50 border-purple-200 text-purple-700',
    description: 'Take structured courses to learn ML deeply',
    topics: [
      {
        id: 'courses-fcc',
        title: 'freeCodeCamp ML Introduction',
        description: 'Free beginner-friendly ML course',
        resources: [
          {
            id: 'courses-fcc-ml',
            title: 'freeCodeCamp — Machine Learning with Python',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '10 hours',
            url: 'https://www.youtube.com/watch?v=i_LwzRVP7bg',
          },
        ],
      },
      {
        id: 'courses-andrew',
        title: 'Andrew Ng ML Specialization',
        description: 'The gold standard ML course by Andrew Ng',
        resources: [
          {
            id: 'courses-andrew-coursera',
            title: 'Machine Learning Specialization (Coursera)',
            type: 'Course',
            difficulty: 'Intermediate',
            time: '60 hours',
            url: 'https://www.coursera.org/specializations/machine-learning-introduction',
          },
        ],
      },
      {
        id: 'courses-cs229',
        title: 'Stanford CS229',
        description: 'Stanford\'s graduate-level ML course',
        resources: [
          {
            id: 'courses-cs229-yt',
            title: 'Stanford CS229 Lectures (YouTube)',
            type: 'YouTube',
            difficulty: 'Advanced',
            time: '25 hours',
            url: 'https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU',
          },
        ],
      },
      {
        id: 'courses-fastai',
        title: 'fast.ai Practical Deep Learning',
        description: 'Top-down practical approach to deep learning',
        resources: [
          {
            id: 'courses-fastai-course',
            title: 'Practical Deep Learning for Coders',
            type: 'Course',
            difficulty: 'Intermediate',
            time: '30 hours',
            url: 'https://course.fast.ai/',
          },
        ],
      },
      {
        id: 'courses-hf',
        title: 'Hugging Face NLP Course',
        description: 'Learn NLP with transformers',
        resources: [
          {
            id: 'courses-hf-nlp',
            title: 'Hugging Face NLP Course',
            type: 'Course',
            difficulty: 'Intermediate',
            time: '15 hours',
            url: 'https://huggingface.co/learn/nlp-course',
          },
        ],
      },
      {
        id: 'courses-3b1b-nn',
        title: '3Blue1Brown Neural Networks',
        description: 'Visual explanation of neural networks',
        resources: [
          {
            id: 'courses-3b1b-nn-yt',
            title: '3Blue1Brown — Neural Networks',
            type: 'YouTube',
            difficulty: 'Beginner',
            time: '4 hours',
            url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'Who created the famous ML course on Coursera?',
        options: ['Geoffrey Hinton', 'Andrew Ng', 'Yann LeCun', 'Ian Goodfellow'],
        answer: 1,
      },
      {
        question: 'What approach does fast.ai advocate?',
        options: ['Theory-first', 'Top-down practical', 'Math-heavy', 'Research-only'],
        answer: 1,
      },
      {
        question: 'Hugging Face is known for which area of ML?',
        options: ['Computer Vision only', 'NLP/Transformers', 'Robotics', 'Quantum ML'],
        answer: 1,
      },
    ],
  },
  {
    id: 'projects',
    title: 'Build Projects',
    icon: 'Rocket',
    color: 'from-orange-500 to-red-600',
    colorLight: 'bg-orange-50 border-orange-200 text-orange-700',
    description: 'Apply your knowledge by building real ML projects',
    topics: [
      {
        id: 'proj-titanic',
        title: 'Kaggle Titanic',
        description: 'Classic binary classification challenge',
        resources: [
          {
            id: 'proj-titanic-kaggle',
            title: 'Kaggle Titanic Competition',
            type: 'Project',
            difficulty: 'Beginner',
            time: '5 hours',
            url: 'https://www.kaggle.com/c/titanic',
          },
        ],
      },
      {
        id: 'proj-housing',
        title: 'Kaggle House Prices',
        description: 'Regression challenge predicting house prices',
        resources: [
          {
            id: 'proj-housing-kaggle',
            title: 'Kaggle House Prices Competition',
            type: 'Project',
            difficulty: 'Beginner',
            time: '8 hours',
            url: 'https://www.kaggle.com/c/house-prices-advanced-regression-techniques',
          },
        ],
      },
      {
        id: 'proj-recsys',
        title: 'Recommendation System',
        description: 'Build a content or collaborative filtering recommender',
        resources: [
          {
            id: 'proj-recsys-tutorial',
            title: 'Building a Recommendation System',
            type: 'Practice',
            difficulty: 'Intermediate',
            time: '10 hours',
            url: 'https://www.kaggle.com/code/ibtesama/getting-started-with-a-movie-recommendation-system',
          },
        ],
      },
      {
        id: 'proj-imgclass',
        title: 'Image Classifier',
        description: 'Build a CNN image classifier with PyTorch or TensorFlow',
        resources: [
          {
            id: 'proj-imgclass-pytorch',
            title: 'PyTorch Image Classification Tutorial',
            type: 'Practice',
            difficulty: 'Intermediate',
            time: '8 hours',
            url: 'https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html',
          },
        ],
      },
      {
        id: 'proj-personal',
        title: 'Personal ML Project',
        description: 'Design and build your own ML project from scratch',
        resources: [
          {
            id: 'proj-personal-guide',
            title: 'ML Project Ideas & Guide',
            type: 'Docs',
            difficulty: 'Intermediate',
            time: '20 hours',
            url: 'https://github.com/ashishpatel26/500-AI-Machine-learning-Deep-learning-Computer-vision-NLP-Projects-with-code',
          },
        ],
      },
      {
        id: 'proj-portfolio',
        title: 'GitHub Portfolio',
        description: 'Publish all projects to GitHub with proper READMEs',
        resources: [
          {
            id: 'proj-portfolio-guide',
            title: 'How to Build a Data Science Portfolio',
            type: 'Docs',
            difficulty: 'Beginner',
            time: '3 hours',
            url: 'https://www.dataquest.io/blog/build-a-data-science-portfolio/',
          },
        ],
      },
    ],
    quiz: [
      {
        question: 'What type of problem is the Titanic challenge?',
        options: ['Regression', 'Classification', 'Clustering', 'Reinforcement Learning'],
        answer: 1,
      },
      {
        question: 'Which technique is commonly used for recommendation systems?',
        options: ['Decision Trees', 'Collaborative Filtering', 'PCA', 'K-means'],
        answer: 1,
      },
      {
        question: 'CNN stands for:',
        options: ['Central Neural Network', 'Convolutional Neural Network', 'Connected Node Network', 'Computed Number Network'],
        answer: 1,
      },
    ],
  },
];

export const PROJECT_CHECKLIST = [
  'Understand problem',
  'Load dataset',
  'Clean data',
  'Train model',
  'Evaluate model',
  'Write README',
  'Push to GitHub',
];

export const BADGES = [
  { id: 'math-starter', title: 'Math Starter', description: 'Complete first math topic', icon: 'Calculator', condition: (completed) => completed.some(id => id.startsWith('math-')) },
  { id: 'python-ready', title: 'Python Ready', description: 'Complete Python basics', icon: 'Code', condition: (completed) => completed.includes('coding-python') },
  { id: 'first-model', title: 'First Model', description: 'Complete Scikit-Learn topic', icon: 'Brain', condition: (completed) => completed.includes('coding-sklearn') },
  { id: 'kaggle-beginner', title: 'Kaggle Beginner', description: 'Complete first Kaggle project', icon: 'Trophy', condition: (completed) => completed.includes('proj-titanic') },
  { id: 'deep-learning', title: 'Deep Learning Explorer', description: 'Complete a deep learning course', icon: 'Sparkles', condition: (completed) => completed.includes('courses-fastai') || completed.includes('courses-3b1b-nn') },
  { id: 'portfolio-builder', title: 'ML Portfolio Builder', description: 'Complete GitHub portfolio', icon: 'FolderGit2', condition: (completed) => completed.includes('proj-portfolio') },
];

export const DAILY_TASKS = [
  { day: 1, task: 'Watch Essence of Linear Algebra videos 1-2', stageId: 'math', topicId: 'math-linalg' },
  { day: 2, task: 'Watch Essence of Linear Algebra videos 3-5', stageId: 'math', topicId: 'math-linalg' },
  { day: 3, task: 'Practice matrix multiplication exercises', stageId: 'math', topicId: 'math-linalg' },
  { day: 4, task: 'Watch Essence of Calculus intro (videos 1-3)', stageId: 'math', topicId: 'math-calc' },
  { day: 5, task: 'Watch Essence of Calculus videos 4-6', stageId: 'math', topicId: 'math-calc' },
  { day: 6, task: 'Watch StatQuest Probability videos', stageId: 'math', topicId: 'math-prob' },
  { day: 7, task: 'Watch StatQuest Statistics videos', stageId: 'math', topicId: 'math-stats' },
  { day: 8, task: 'Take Math Foundation quiz', stageId: 'math', topicId: 'math-stats' },
  { day: 9, task: 'Set up Jupyter Notebook environment', stageId: 'coding', topicId: 'coding-jupyter' },
  { day: 10, task: 'Python basics — variables, loops, functions', stageId: 'coding', topicId: 'coding-python' },
  { day: 11, task: 'Python basics — data structures, OOP', stageId: 'coding', topicId: 'coding-python' },
  { day: 12, task: 'Pandas basics — DataFrames, indexing', stageId: 'coding', topicId: 'coding-pandas' },
  { day: 13, task: 'Pandas practice — cleaning & transforming data', stageId: 'coding', topicId: 'coding-pandas' },
  { day: 14, task: 'NumPy arrays & operations', stageId: 'coding', topicId: 'coding-numpy' },
  { day: 15, task: 'Matplotlib — basic plots & visualization', stageId: 'coding', topicId: 'coding-matplotlib' },
  { day: 16, task: 'Scikit-Learn — first ML model', stageId: 'coding', topicId: 'coding-sklearn' },
  { day: 17, task: 'Take ML Coding Toolkit quiz', stageId: 'coding', topicId: 'coding-sklearn' },
  { day: 18, task: 'Start freeCodeCamp ML course', stageId: 'courses', topicId: 'courses-fcc' },
  { day: 19, task: 'Continue freeCodeCamp ML course', stageId: 'courses', topicId: 'courses-fcc' },
  { day: 20, task: 'Start Andrew Ng ML Specialization Week 1', stageId: 'courses', topicId: 'courses-andrew' },
  { day: 21, task: 'Andrew Ng — Linear Regression', stageId: 'courses', topicId: 'courses-andrew' },
  { day: 22, task: 'Andrew Ng — Logistic Regression', stageId: 'courses', topicId: 'courses-andrew' },
  { day: 23, task: 'Watch 3Blue1Brown Neural Networks series', stageId: 'courses', topicId: 'courses-3b1b-nn' },
  { day: 24, task: 'Start fast.ai course — Lesson 1', stageId: 'courses', topicId: 'courses-fastai' },
  { day: 25, task: 'fast.ai Lesson 2-3', stageId: 'courses', topicId: 'courses-fastai' },
  { day: 26, task: 'Start Hugging Face NLP course', stageId: 'courses', topicId: 'courses-hf' },
  { day: 27, task: 'Take Core ML Courses quiz', stageId: 'courses', topicId: 'courses-hf' },
  { day: 28, task: 'Kaggle Titanic — explore data & EDA', stageId: 'projects', topicId: 'proj-titanic' },
  { day: 29, task: 'Kaggle Titanic — train model & submit', stageId: 'projects', topicId: 'proj-titanic' },
  { day: 30, task: 'Kaggle House Prices — start', stageId: 'projects', topicId: 'proj-housing' },
  { day: 31, task: 'Kaggle House Prices — clean & model', stageId: 'projects', topicId: 'proj-housing' },
  { day: 32, task: 'Build Recommendation System', stageId: 'projects', topicId: 'proj-recsys' },
  { day: 33, task: 'Build Image Classifier', stageId: 'projects', topicId: 'proj-imgclass' },
  { day: 34, task: 'Personal ML project — brainstorm & start', stageId: 'projects', topicId: 'proj-personal' },
  { day: 35, task: 'Personal ML project — train & evaluate', stageId: 'projects', topicId: 'proj-personal' },
  { day: 36, task: 'Publish all projects to GitHub', stageId: 'projects', topicId: 'proj-portfolio' },
  { day: 37, task: 'Take Build Projects quiz & celebrate!', stageId: 'projects', topicId: 'proj-portfolio' },
];

export function getAllResources() {
  const resources = [];
  for (const stage of STAGES) {
    for (const topic of stage.topics) {
      for (const r of topic.resources) {
        resources.push({ ...r, stageId: stage.id, stageTitle: stage.title, topicId: topic.id, topicTitle: topic.title });
      }
    }
  }
  return resources;
}

export function getTotalItems() {
  let count = 0;
  for (const stage of STAGES) {
    for (const topic of stage.topics) {
      count++; // topic itself
      count += topic.resources.length;
    }
  }
  return count;
}
