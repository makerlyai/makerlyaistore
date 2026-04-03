import docx

def extract():
    doc = docx.Document(r"d:\AstroSite\ustrobotix.store-main\fc component for taraporeagrico.docx")
    with open(r"d:\AstroSite\ustrobotix.store-main\products_raw.txt", "w", encoding="utf-8") as f:
        f.write("=== TABLES ===\n")
        for i, table in enumerate(doc.tables):
            f.write(f'\n--- TABLE {i} ---\n')
            for row in table.rows:
                cells = [c.text.strip().replace('\n', ' ') for c in row.cells]
                f.write('|'.join(cells) + '\n')
        f.write("\n=== TEXT ===\n")
        for p in doc.paragraphs:
            if p.text.strip():
                f.write(p.text.strip() + '\n')

if __name__ == "__main__":
    extract()
