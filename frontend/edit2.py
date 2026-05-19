import sys

with open('src/components/PaymentSelection.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace("4. Select Payment Method", "Select Payment Method")

with open('src/components/PaymentSelection.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
