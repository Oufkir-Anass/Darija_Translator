
import tkinter as tk
from tkinter import messagebox
import requests
from requests.auth import HTTPBasicAuth

API_URL = "http://localhost:8080/TranslatorService/api/translator/translate"

USERNAME = "translator"
PASSWORD = "You_password"


def translate_text():
    text = input_text.get("1.0", tk.END).strip()

    if not text:
        messagebox.showwarning("Warning", "Please enter some text.")
        return

    translate_button.config(state="disabled", text="Translating...")
    root.update_idletasks()

    try:
        response = requests.post(
            API_URL,
            data=text.encode("utf-8"),
            headers={"Content-Type": "text/plain"},
            auth=HTTPBasicAuth(USERNAME, PASSWORD),
            timeout=60,
            proxies={"http": None, "https": None}
        )

        if response.status_code == 200:
            output_text.delete("1.0", tk.END)
            output_text.insert(tk.END, response.text)

        elif response.status_code == 401:
            messagebox.showerror(
                "Authentication Error",
                "Invalid username or password."
            )
        else:
            messagebox.showerror(
                "API Error",
                f"HTTP {response.status_code}\n{response.text}"
            )

    except requests.exceptions.RequestException as error:
        messagebox.showerror("Connection Error", str(error))

    finally:
        translate_button.config(state="normal", text="Translate")


# Main window
root = tk.Tk()
root.title("Darija Translator")
root.geometry("650x550")
root.configure(bg="#f3f5f9")
root.resizable(False, False)

# Title
title = tk.Label(
    root,
    text="Darija Translator",
    font=("Arial", 24, "bold"),
    bg="#f3f5f9",
    fg="#243b63"
)
title.pack(pady=20)

subtitle = tk.Label(
    root,
    text="Translate your text into Moroccan Darija",
    font=("Arial", 11),
    bg="#f3f5f9",
    fg="#777777"
)
subtitle.pack()

# Input
tk.Label(
    root,
    text="Enter your text:",
    font=("Arial", 12, "bold"),
    bg="#f3f5f9"
).pack(anchor="w", padx=35, pady=(20, 5))

input_text = tk.Text(
    root,
    height=7,
    font=("Arial", 12),
    wrap="word",
    bd=1,
    relief="solid"
)
input_text.pack(fill="x", padx=35)

# Translate button
translate_button = tk.Button(
    root,
    text="Translate",
    font=("Arial", 12, "bold"),
    bg="#315efb",
    fg="white",
    activebackground="#244bd1",
    cursor="hand2",
    command=translate_text
)
translate_button.pack(pady=18, ipadx=25, ipady=7)

# Output
tk.Label(
    root,
    text="Translation:",
    font=("Arial", 12, "bold"),
    bg="#f3f5f9"
).pack(anchor="w", padx=35, pady=(5, 5))

output_text = tk.Text(
    root,
    height=7,
    font=("Arial", 13),
    wrap="word",
    bd=1,
    relief="solid",
    bg="#ffffff"
)
output_text.pack(fill="x", padx=35)

root.mainloop()
