
import streamlit as st
import pandas as pd

st.set_page_config(
    page_title="BizLens AI",
    page_icon="📊",
    layout="wide"
)

st.title("📊 BizLens AI")
st.subheader("Your AI-Powered Business Intelligence Assistant")

st.write(
    "Upload your business documents and datasets. "
    "BizLens AI will help you understand your business information."
)

st.divider()

st.header("📁 Knowledge Upload")

uploaded_files = st.file_uploader(
    "Upload your business files",
    type=["pdf", "docx", "csv", "xlsx"],
    accept_multiple_files=True
)

if uploaded_files:

    st.success(f"{len(uploaded_files)} file(s) uploaded!")

    for file in uploaded_files:

        with st.expander(file.name):

            st.write("File size:", file.size, "bytes")

            if file.name.endswith(".csv"):
                df = pd.read_csv(file)
                st.dataframe(df.head())

            elif file.name.endswith(".xlsx"):
                df = pd.read_excel(file)
                st.dataframe(df.head())

            else:
                st.info(
                    "Document detected. "
                    "Text extraction will be implemented "
                    "in our next development phase."
                )

else:
    st.info("Upload your first business document to get started.")

st.divider()

st.caption("BizLens AI | Intelligent Business Knowledge Platform")
