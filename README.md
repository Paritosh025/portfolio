# AI Engineer

**Agentic AI & LLM Systems | RAG & NLP**

I'm a Master's student in Data Science at TU Dortmund. I build AI agents and RAG systems, deploy them on AWS, and test them with real measurements. I'm also a co-author of an ICPR 2024 paper on text generation.

📍 Dortmund, Germany. **Open to internships and working student roles in AI and LLM engineering.**

[LinkedIn](https://www.linkedin.com/in/paritosh-sharma-ai) · [GitHub](https://github.com/Paritosh025) · [Email](mailto:paritoshsharma025@gmail.com)

## Projects

### [TripPolicy Copilot](https://github.com/Paritosh025/trippolicy-copilot)

*AI agents that plan business trips and catch policy violations before booking, not after the money is spent.*

- **Multi-agent system:** a LangGraph supervisor runs flight, hotel, weather and policy agents in parallel, with live travel data from 3 MCP servers.
- **Human approval:** a manager approves each trip or sends it back for changes. PostgreSQL checkpoints keep paused trips safe through restarts.
- **Corrective RAG:** raised the rate of finding the right policy clause first (hit@1) from **0.77 to 0.96** with clause-aware chunking and an ONNX cross-encoder reranker.
- **Policy checks:** combined rules in code with LLM judgment, raising detected policy violations from **29% to 100%** on a live 10-trip benchmark.
- **Speed and cost:** cut planning time by **52%** (42.4 s to 20.5 s) and cost per trip by **33%** on the same benchmark.

`LangGraph` `MCP` `Corrective RAG` `FastAPI` `PostgreSQL` `ONNX Runtime` `AWS`

### [NeedToKnow](https://github.com/Paritosh025/needtoknow-ai)

*A secure enterprise RAG assistant that gives employees cited answers from company documents while keeping restricted files out of reach.*

- **Permission-aware retrieval:** tenant and group permissions are part of every Pinecone query, so restricted documents never reach the LLM. Tests found **0 leaks in 660** retrieved passages.
- **Agentic RAG:** a LangGraph flow on AWS Bedrock grades the evidence, then answers, rewrites the query or refuses. It answered **29 of 29** test questions correctly, typically in **2.4 s**.
- **Guardrails:** regex checks and Amazon Bedrock Guardrails raised blocked prompt injections from **88.5% to 100%** on a red-team set and stopped 9 of 10 unseen attacks.
- **Privacy and audit:** output checks mask personal data and block leaked credentials, with an audit trail of every chat request.
- **CI/CD and deployment:** **136 tests**, evaluation gates and Docker builds run in GitHub Actions, which deploys through Amazon ECR to EC2.

`AWS Bedrock` `LangGraph` `Pinecone` `Guardrails` `Docker` `GitHub Actions`

### [Plant Species Classifier](https://github.com/Paritosh025/plant-species-classifier)

*Image classifier for 12 plant seedling species, built on a 4,750-image dataset.*

- **Transfer learning:** fine-tuned ResNet-18, DenseNet-121, EfficientNet-B0 and ViT-B/16 in PyTorch Lightning and compared them with a custom CNN baseline on the same data split.
- **Results:** the fine-tuned models reached **96.6% to 97.9% accuracy** on **713 unseen test images** (macro F1 up to 0.98), against 87.4% for the CNN baseline.
- **Model efficiency:** EfficientNet-B0 nearly matches ViT-B/16 (97.8% vs. 97.9%) with over **20 times fewer parameters** and runs about **6 times faster** on a CPU.
- **Error analysis:** traced nearly half of DenseNet-121's errors to two similar grasses, and used Grad-CAM heatmaps to check that EfficientNet-B0 focuses on the leaves, not the background.

`PyTorch Lightning` `Vision Transformer` `EfficientNet` `Transfer Learning` `Grad-CAM`

## Research Experience

### Student Researcher & Co-Author, IIIT Una

*July 2023 to December 2023*

- Co-authored [AI Based Story Generation](https://doi.org/10.1007/978-3-031-78128-5_3), a peer-reviewed ICPR 2024 paper (Springer LNCS), in a three-student team supervised by Dr. Neha Sharma.
- Fine-tuned **GPT-2 (124M)** with PyTorch and Hugging Face Transformers on 12 novels and compared it with an LSTM baseline in TensorFlow/Keras.
- Evaluated both models with a human survey and GPT-4o as an LLM judge. GPT-2 raised human-rated coherence from **3.1 to 7.0 out of 10**.

### Research Intern, IIT Patna

*January 2023 to May 2023*

- Researched automated radiology-report generation, where a model drafts a written report from a chest X-ray, and presented progress in weekly research meetings.
- Prepared the Indiana University dataset (**7,470 X-rays, 3,955 reports**) with Python, Pandas and OpenCV: parsed XML reports, cleaned the text and paired images with their findings.
- Reproduced a public CNN–LSTM captioning baseline in TensorFlow/Keras (CheXNet encoder, GloVe embeddings, LSTM decoder) and tested adding CheXpert data to improve it.

## Technical Skills

- **Agentic AI & LLMs:** LangGraph, LangChain, Multi-Agent Systems, RAG, MCP, OpenAI API, AWS Bedrock, Guardrails, LLM Evaluation, LangSmith, Prompt Engineering
- **Machine Learning & NLP:** PyTorch, TensorFlow, Hugging Face Transformers, GPT-2, T5, LSTM, Computer Vision (ViT, ResNet, EfficientNet), scikit-learn, ONNX Runtime
- **Backend & Cloud:** FastAPI, PostgreSQL, Pinecone, Docker, Linux, GitHub Actions, pytest, AWS (S3, ECR, EC2)
- **Data Science:** Pandas, NumPy, Statistical Modeling, Simulation-Based Inference, Model Evaluation
- **Programming:** Python, SQL, C/C++, JavaScript
- **Languages:** English (C1, fluent), German (B1, in progress)

## Education

**M.Sc. Data Science, TU Dortmund University** (2024 to present)<br>
Focus areas: Statistical Learning, Deep Learning, Big Data Analytics, Applied Bayesian Data Analysis, Simulation-Based Inference

**B.Tech Computer Science and Engineering, IIIT Una** (2020 to 2024)<br>
Core coursework: Machine Learning, Deep Learning, NLP, Database Management Systems, Data Structures & Algorithms, Linear Algebra, Probability & Statistics

## Certification

**Image Processing with MATLAB**, MathWorks, October 2023
