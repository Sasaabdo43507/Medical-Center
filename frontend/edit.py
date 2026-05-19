import sys

with open('src/pages/BookingPage.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

find_str = """          <div className="flex gap-4">
            <button onClick={handleBack}"""

replace_str = """          <PaymentSelection onSelect={(method) => setBookingData({...bookingData, paymentMethod: method})} />

          <div className="flex gap-4">
            <button onClick={handleBack}"""

content = content.replace(find_str, replace_str)

with open('src/pages/BookingPage.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
