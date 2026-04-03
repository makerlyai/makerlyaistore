import json
import random
import uuid

def generate_data_ts():
    products = []
    
    with open(r"d:\AstroSite\ustrobotix.store-main\products_raw.txt", "r", encoding="utf-8") as f:
        lines = f.readlines()
        
    current_category = "General"
    
    for line in lines:
        line = line.strip()
        if not line or line.startswith("===") or line.startswith("---") or line.startswith("Category|Name|") or line.startswith("Package"):
            continue
            
        parts = line.split("|")
        if len(parts) >= 3:
            category_raw = parts[0].strip()
            if category_raw and category_raw != "Category":
                current_category = category_raw
                
            name = parts[1].strip()
            specs = parts[2].strip()
            
            if not name:
                continue
                
            # Basic price generation logic (INR)
            price = float(round(random.uniform(50, 2500), 2))
            
            # Simple category mapping
            cat = "Accessory"
            low_cat = current_category.lower()
            if "electronics" in low_cat or "kit" in low_cat:
                cat = "Board"
            elif "sensors" in low_cat or "iot" in low_cat:
                cat = "Sensor"
            elif "robot" in low_cat or "mechan" in low_cat:
                cat = "Actuator"
            
            products.append({
                "id": str(uuid.uuid4()),
                "name": name,
                "price": price,
                "category": cat,
                "image": "/images/placeholder.jpg",
                "spec": specs
            })
            
    # Remove duplicates by name
    seen = set()
    unique_products = []
    for p in products:
        if p["name"] not in seen:
            seen.add(p["name"])
            unique_products.append(p)
            
    ts_content = "export interface Product {\n"
    ts_content += "  id: string;\n"
    ts_content += "  name: string;\n"
    ts_content += "  price: number;\n"
    ts_content += "  category: string;\n"
    ts_content += "  image: string;\n"
    ts_content += "  spec: string;\n"
    ts_content += "}\n\n"
    
    ts_content += "export const PRODUCTS: Product[] = [\n"
    for p in unique_products:
        ts_content += f"  {json.dumps(p)},\n"
    ts_content += "];\n"
    
    with open(r"d:\AstroSite\ustrobotix.store-main\src\lib\data.ts", "w", encoding="utf-8") as f:
        f.write(ts_content)

if __name__ == "__main__":
    generate_data_ts()
