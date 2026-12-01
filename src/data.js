// All the text on the site lives here.
// Edit this file to update your projects, links and contact details.

export const me = {
  name: 'Sherlyn',
  email: 'sherlynkok@gmail.com',
  github: 'https://github.com/shr0914',
  linkedin: 'https://www.linkedin.com/in/sherlyn-kok/',
  resume: '/myresume.pdf', // in /public/myresume.pdf
}

export const projects = [
  {
    id: 'bird',
    title: 'Bird species classifier',
    year: '2026',
    summary:
      'Upload a photo and it names the bird out of 200 species, then shows where the model looked.',
    did: [
      'Trained a ConvNeXt-Tiny model on the CUB-200 dataset',
      'Runs fully in the browser with ONNX Runtime Web, so photos never leave your device',
      'Grad-CAM heatmap of the regions the model focused on, plus reference photos of the top 3 guesses',
      'Deployed to GitHub Pages with GitHub Actions',
    ],
    stack: 'ConvNeXt, ONNX Runtime Web, Grad-CAM, JavaScript',
    links: [
      { label: 'Open the live demo', href: 'https://shr0914.github.io/aml-birdspeciesclas/' },
      { label: 'View code', href: 'https://github.com/shr0914/aml-birdspeciesclas' },
    ],
    demo: 'https://shr0914.github.io/aml-birdspeciesclas/',
  },
  {
    id: 'health',
    title: 'Healthcare network website',
    year: '2026',
    summary:
      'Final year project: a full-stack site for a social-impact healthcare network, built for a real client.',
    did: [
      'Product owner and main client contact for a 6-person Agile team, sprints tracked on Jira',
      'Scope grew from a frontend redesign to a full-stack platform with a CMS-driven newsletter',
      'Animated carousels, hover and swipe team cards and an SVG data chart with motion/react',
      'Checkout with proof-of-payment upload and a shipping calculator',
      'CI/CD with GitHub Actions; ran user testing and presented the findings',
    ],
    stack: 'React, Vite, motion/react, PHP, MongoDB',
    note: 'Client work under NDA, so the code is private. Happy to walk through it in an interview.',
    links: [{ label: 'Visit our version of the site', href: 'https://dev1.seowzj.com/' }],
  },
  {
    id: 'plant',
    title: 'Compositional plant disease recognition',
    year: '2026',
    summary:
      'Identifies crop and disease pairs, including combinations the model never saw in training.',
    did: [
      'Built the independent ResNet-50 crop and disease baselines (about 67–68% top-1 on seen pairs)',
      'Team method extends a frozen BioCLIP 2 model and beats every baseline on unseen pairs',
      'Web demo returns the crop, disease, top-5 candidates and similar training images',
    ],
    stack: 'Python, PyTorch, OpenCLIP, Hugging Face',
    links: [
      { label: 'View code', href: 'https://github.com/AML-Group-1/compositional-plant-disease' },
    ],
  },
  {
    id: 'dessert',
    title: 'Dessert shop app with automated testing',
    year: '2025',
    summary:
      'A cashier app that totals orders with tax and an evening discount, tested automatically on two operating systems.',
    did: [
      'Built the web app in HTML, CSS and JavaScript: menu with photos, quantity inputs, live bill with 6% SST and a discount toggle',
      'Wrote data-driven Selenium tests in Python that check 10 order scenarios from a CSV file, all passing',
      'Ran the tests headless in GitHub Actions on Ubuntu and Windows, saving bill screenshots as artifacts',
      'High Distinction extension task for the Software Testing unit',
    ],
    stack: 'HTML, CSS, JavaScript, Python, Selenium, GitHub Actions',
    links: [
      { label: 'View code', href: 'https://github.com/shr0914/software-testing-project' },
    ],
  },
  {
    id: 'bigdata',
    title: 'Big data pipelines',
    year: '2026',
    summary: 'Text analytics on a Dockerized Hadoop cluster, and exploratory analysis in Databricks.',
    did: [
      'Wrote a Python MapReduce streaming pipeline with stopword filtering',
      'Explored and analyzed a dataset with Spark in Databricks',
    ],
    stack: 'Hadoop, Docker, Python, Spark, Databricks',
    links: [],
  },
]

export const skills = [
  ['Frontend', 'React, JavaScript, HTML, CSS, motion/react, Vite, responsive layouts'],
  ['Design', 'UI/UX, wireframing, posters, Canva, Photoshop and Illustrator (basic)'],
  ['AI and data', 'Image classification, transfer learning, ONNX in the browser, Python, Spark'],
  ['Workflow', 'Git, GitHub Actions, Selenium, Jira, Agile, VS Code, AI-assisted development'],
]
