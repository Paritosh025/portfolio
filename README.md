# AI Engineer

**Agentic AI & LLM Systems | RAG & NLP**

I'm a Master's student in Data Science at TU Dortmund. I work on different kinds of AI agents, from multi-agent trip planners to secure RAG assistants, and I want to keep building in this field. I'm also a co-author of an ICPR 2024 paper on text generation.

**Website:** https://paritosh025.github.io/portfolio/

📍 Dortmund, Germany. **Open to internships and working student roles in AI and LLM engineering.**

[LinkedIn](https://www.linkedin.com/in/paritosh-sharma-ai) · [GitHub](https://github.com/Paritosh025) · [Email](mailto:paritoshsharma025@gmail.com)

## Projects

### TripPolicy Copilot: Multi-Agent Travel Policy Assistant ([GitHub](https://github.com/Paritosh025/trippolicy-copilot))

**2026**

*AI agents that plan business trips and catch policy violations before booking, not after the money is spent.*

- **Multi-agent system:** a LangGraph supervisor runs flight, hotel, weather and policy agents in parallel, with live travel data from 3 MCP servers.
- **Human approval:** a manager approves each trip or sends it back for changes. PostgreSQL checkpoints keep paused trips safe through restarts.
- **Workflow automation:** an n8n workflow connects the agent API to email: a form takes the trip request, the manager gets the policy violations by email and approves or asks for changes, and every decision is saved in an audit log.
- **Corrective RAG:** improved policy search with clause-aware chunking and an ONNX cross-encoder reranker. The right clause now ranks first (hit@1) for **96%** of test questions, up from **77%**.
- **Policy checks:** combined rules in code with LLM judgment, raising detected policy violations from **29% to 100%** on a live 10-trip benchmark, confirmed in a second run.
- **Speed and cost:** cut planning time by **52%** (42.4 s to 20.5 s) and cost per trip by **33%** on the same benchmark.

`LangGraph` `MCP` `n8n` `Corrective RAG` `FastAPI` `PostgreSQL` `ONNX Runtime` `AWS`

### NeedToKnow: Secure Enterprise RAG Assistant ([GitHub](https://github.com/Paritosh025/needtoknow-ai))

**2026**

*Answers employee questions from company documents with sources, using only files that each employee is allowed to see.*

- **Permission-aware retrieval:** tenant and group permissions are part of every Pinecone query, so restricted documents never reach the LLM. Tests found **0 leaks in 660** retrieved passages.
- **Agentic RAG:** a LangGraph workflow on AWS Bedrock checks the evidence first, then answers, rewrites the query or refuses. It answered **29 of 29** test questions correctly, typically in **2.4 s**.
- **Guardrails:** regex checks and Amazon Bedrock Guardrails raised blocked prompt injections from **88.5% to 100%** on a red-team set and stopped 9 of 10 unseen attacks.
- **Privacy and audit:** output checks mask personal data (emails, phone numbers, IBANs, tax IDs) and block leaked credentials, with an audit trail of every chat request.
- **CI/CD and deployment:** a GitHub Actions pipeline runs **161 tests**, security scans (Bandit, pip-audit) and prompt-injection checks on every code change, then builds a Docker image and deploys it through Amazon ECR to EC2.

`AWS Bedrock` `LangGraph` `Pinecone` `Guardrails` `Docker` `GitHub Actions`

### Plant Species Classifier: Deep Learning Model Comparison ([GitHub](https://github.com/Paritosh025/plant-species-classifier))

**2025**

*Image classifier for 12 plant seedling species, built on a 4,750-image dataset.*

- **Transfer learning:** fine-tuned ResNet-18, DenseNet-121, EfficientNet-B0 and ViT-B/16 in PyTorch Lightning and compared them with a custom CNN baseline on the same data split.
- **Data pipeline:** removed duplicate images and built a stratified **70/15/15 train/validation/test split**, with random crops, flips and color changes to reduce overfitting.
- **Results:** the fine-tuned models reached **96.6% to 97.9% accuracy** on **713 unseen test images** (macro F1 up to 0.98), against 87.4% for the CNN baseline.
- **Model efficiency:** EfficientNet-B0 nearly matches ViT-B/16 (97.8% vs. 97.9%) with over **20 times fewer parameters** and runs about **6 times faster** on a CPU.
- **Error analysis:** traced nearly half of DenseNet-121's errors to two similar grasses, and used Grad-CAM heatmaps to check that EfficientNet-B0 focuses on the leaves, not the background.

`PyTorch Lightning` `Vision Transformer` `EfficientNet` `Transfer Learning` `Grad-CAM`

## Research Experience

### Student Researcher & Co-Author, IIIT Una

*July 2023 to December 2023*

- Co-authored [AI Based Story Generation](https://doi.org/10.1007/978-3-031-78128-5_3), a peer-reviewed ICPR 2024 paper (Springer LNCS), in a three-student team supervised by Dr. Neha Sharma.
- Built the NLP pipeline: cleaned and merged 12 novels (9.7M characters) and split the text into 128-token blocks.
- Fine-tuned **GPT-2 (124M)** for 11 epochs with PyTorch and Hugging Face Transformers, and compared it with an LSTM baseline in TensorFlow/Keras.
- Evaluated both models with a human survey and GPT-4o as an LLM judge. GPT-2 raised human-rated coherence from **3.1 to 7.0 out of 10**.
- Showed that GPT-2 beats the LSTM on all five human-rated criteria (grammar, spelling, coherence, context and syntax) and in the GPT-4o evaluation (**56 vs. under 10 out of 100**).

### Research Intern, IIT Patna

*January 2023 to May 2023*

- Built an **automatic radiology report generator** in TensorFlow/Keras that writes the findings section of a report from a patient's frontal and lateral chest X-rays, to reduce radiologists' workload.
- Created the Indiana University data pipeline (Python, Pandas, OpenCV): parsed **3,955 XML reports**, paired **7,470 X-rays** with their findings for **3,350 patients** and split them **by patient** (2,500 / 500 / 350) to prevent leakage.
- Trained an **encoder-decoder model with attention**: CheXNet (DenseNet-121) features of both views, GloVe word embeddings (300-d) and a 256-unit GRU decoder that attends to different image regions for each word.
- Found that **78%** of the training targets were padding and fixed the loss masking; added rare-word loss weights, early stopping and beam search, tuned on the validation patients.
- Raised **BLEU-1 from 0.19 to 0.41** and **BLEU-4 from 0.06 to 0.12** over the original model on **350 test patients**.

## Technical Skills

- **Agentic AI & LLMs:** LangGraph, LangChain, Multi-Agent Systems, RAG, MCP, OpenAI API, AWS Bedrock, Guardrails, LLM Evaluation, LangSmith, Prompt Engineering
- **Machine Learning & NLP:** PyTorch, TensorFlow, Hugging Face Transformers, GPT-2, T5, LSTM, Computer Vision (ViT, ResNet, EfficientNet), scikit-learn, ONNX Runtime
- **Backend & Cloud:** FastAPI, REST APIs, PostgreSQL, Pinecone, Docker, Linux, Git, GitHub Actions, CI/CD, pytest, AWS (S3, ECR, EC2)
- **Data Science:** Pandas, NumPy, Statistical Modeling, Simulation-Based Inference, Model Evaluation
- **Programming:** Python, SQL, C/C++, JavaScript
- **Languages:** English (C1, fluent), German (B1, in progress)

## Education

**M.Sc. Data Science, TU Dortmund University** (2024 to present)<br>
Focus areas: Statistical Learning, Deep Learning, Big Data Analytics, Applied Bayesian Data Analysis, Simulation-Based Inference

**B.Tech Computer Science and Engineering, IIIT Una** (2020 to 2024)<br>
Focus areas: Machine Learning, Deep Learning, NLP, Database Management Systems, Data Structures & Algorithms, Linear Algebra, Probability & Statistics
