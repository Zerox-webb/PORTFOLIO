import sys

def make_pdf(filename, text_content):
    # PDF objects list
    objs = []
    
    # 1: Catalog
    objs.append(b"<< /Type /Catalog /Pages 2 0 R >>")
    # 2: Pages
    objs.append(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    # 3: Page Definition
    objs.append(b"<< /Type /Page /Parent 2 0 R /Resources 4 0 R /MediaBox [0 0 595.27 841.89] /Contents 5 0 R >>")
    # 4: Font Resource
    objs.append(b"<< /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> /F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> >> >>")
    
    # Page text stream rendering
    stream_lines = []
    stream_lines.append("BT")
    stream_lines.append("/F1 10 Tf")
    stream_lines.append("12.5 TL")
    stream_lines.append("40 800 Td")
    
    for line in text_content:
        if line.startswith("### "):
            # Accent header bolding styling
            title = line.replace("### ", "")
            escaped = title.replace('(', '\\(').replace(')', '\\)')
            stream_lines.append(f"/F2 11 Tf ({escaped}) Tj T* /F1 10 Tf")
        elif line.startswith("## "):
            # Main section bolding styling
            section = line.replace("## ", "")
            escaped = section.replace('(', '\\(').replace(')', '\\)')
            stream_lines.append(f"T* /F2 12.5 Tf ({escaped}) Tj T* /F1 10 Tf")
        else:
            escaped = line.replace('(', '\\(').replace(')', '\\)')
            stream_lines.append(f"({escaped}) Tj T*")
        
    stream_lines.append("ET")
    stream_data = "\n".join(stream_lines).encode('latin1')
    
    # 5: Text content stream
    objs.append(f"<< /Length {len(stream_data)} >>\nstream\n".encode('latin1') + stream_data + b"\nendstream")
    
    # Compile file
    with open(filename, 'wb') as f:
        f.write(b"%PDF-1.4\n")
        
        offsets = []
        for i, obj in enumerate(objs):
            offsets.append(f.tell())
            f.write(f"{i+1} 0 obj\n".encode('latin1'))
            f.write(obj)
            f.write(b"\nendobj\n")
            
        xref_pos = f.tell()
        f.write(b"xref\n")
        f.write(f"0 {len(objs)+1}\n".encode('latin1'))
        f.write(b"0000000000 65535 f \n")
        for offset in offsets:
            f.write(f"{offset:010d} 00000 n \n".encode('latin1'))
            
        f.write(b"trailer\n")
        f.write(f"<< /Size {len(objs)+1} /Root 1 0 R >>\n".encode('latin1'))
        f.write(b"startxref\n")
        f.write(f"{xref_pos}\n".encode('latin1'))
        f.write(b"%%EOF\n")

# Resume lines matching the uploaded OCR
resume_text = [
    "### Karan Kumar Motton",
    "Hoshiarpur, Punjab | +91 7719669033 | talkwithkaran77@gmail.com",
    "LinkedIn: www.linkedin.com/in/karankumarmotton77 | GitHub: github.com/Zerox-webb",
    "",
    "## Profile",
    "B.Tech IT graduate (2026, CGPA: 7.9/10) specializing in Machine Learning, Generative AI, and Python.",
    "Proficient in Scikit-learn, Pandas, NumPy, TensorFlow, LangChain, Hugging Face, Ollama, and OpenAI API",
    "-- with hands-on experience building end-to-end ML pipelines and intelligent AI applications,",
    "achieving up to 88% model accuracy on real-world datasets. Seeking entry-level roles in AI/ML, Data Science, and Data Analytics.",
    "",
    "## Project",
    "Data Science & Machine Learning Projects",
    "### Titanic Survival Prediction",
    "1. Technologies: Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn",
    "2. Cleaned and preprocessed the dataset by handling missing values, outliers, and data inconsistencies.",
    "3. Performed exploratory data analysis (EDA) and feature engineering to identify key patterns.",
    "4. Built and evaluated classification models using Scikit-learn, achieving 85%+ prediction accuracy.",
    "",
    "### Countries by Population Analysis",
    "- Technologies: Python, Pandas, NumPy, Matplotlib, Seaborn.",
    "- Cleaned, transformed, and analyzed population datasets using Pandas and NumPy.",
    "- Conducted exploratory data analysis (EDA) and created visualizations to identify global population trends.",
    "- Generated actionable insights through statistical analysis and interactive data visualizations.",
    "",
    "### NEURIXA AI - LLM-Augmented Drug Interaction & Adverse Effects Prediction System",
    "- Technologies: Python, FastAPI, Next.js 14, TypeScript, MongoDB, LangChain, Ollama (Llama 3),",
    "  Scikit-learn, OpenCV, EasyOCR, Tailwind CSS",
    "- Developed a full-stack Generative AI application using Python (FastAPI) for backend and Next.js 14 for frontend.",
    "- Built a RAG pipeline with LangChain and Ollama (Llama 3) to analyze medical data and generate responses.",
    "- Implemented OCR with EasyOCR and OpenCV to extract text from prescriptions and medicine labels.",
    "- Used MongoDB for data storage and Scikit-learn for data preprocessing and machine learning workflows.",
    "",
    "## Skills",
    "- Languages & Tools: Python | SQL | GitHub | Jupyter Notebook | Streamlit | FastAPI | Matplotlib | NumPy | Pandas | Scikit-learn | TensorFlow.",
    "- AI/ML: Machine Learning | Deep Learning | NLP | Generative AI | K-Means | KNN | Logistic Regression | Feature Engineering | GridSearchCV | EDA.",
    "- Generative AI: LangChain | Hugging Face | Ollama | OpenAI API | RAG | Prompt Engineering | Vector Databases | LLM Integration.",
    "- Software Packages: Google Colab | Jupyter Notebook | Antigravity | VS Code | Ollama",
    "",
    "## Certifications",
    "- Fundamentals Of Encryption & Quantum-Safe Techniques, IBM Skill Network",
    "- Full Stack Development(MERN), Novitech",
    "- OCI GEN AI, Oracle",
    "",
    "## Education",
    "### Govt. Senior Secondary School Baghpur Sataur, Hoshiarpur (Apr 2021 to Mar 2022)",
    "Class XII (Science)",
    "### Rayat Bahra Institute of Engineering And Nano-Technology, Hoshiarpur (Jun 2022-Jun 2026)",
    "B.Tech(Information Technology) CGPA: 7.9/10",
    "",
    "## Languages",
    "Hindi, English, Punjabi",
    "",
    "## Experience",
    "### Management trainee, Mozohunt",
    "- Coordinated operations across a team of 5+ members and prepared Python-based reports and performance summaries, reducing reporting time by 25% through automation.",
    "",
    "### AI & Data Science Intern, Coder Roots",
    "- Worked on AI, Data Science, Data Analytics, and Generative AI projects.",
    "- Built ML models and dashboards using Python, SQL, Pandas, Scikit-learn, Power BI, and Tableau.",
    "- Developed LLM/RAG applications with LangChain and FastAPI.",
    "- Performed data preprocessing, model development, and AI application deployment."
]

make_pdf("public/assets/resume/Karan_Kumar_Motton_Resume.pdf", resume_text)
print("PDF created successfully!")
