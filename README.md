# CSV ↔ JSON Converter

A simple web application that converts **CSV (Comma-Separated Values)** data into **JSON (JavaScript Object Notation)** and vice versa.
This tool helps users quickly transform structured data formats using pure JavaScript without any external libraries.

## Features

* Convert CSV data to JSON
* Convert JSON data to CSV
* Input validation for both CSV and JSON
* Clear button to reset both input fields
* Simple and user-friendly interface
* Built using pure HTML, CSS, and JavaScript

## Technologies Used

* HTML
* CSS
* JavaScript

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in your web browser.
4. Paste CSV or JSON data into the appropriate text box.
5. Click the conversion button.

## CSV to JSON Example

### CSV Input

```
name,age,city
Alice,25,New York
Bob,30,London
```

### JSON Output

```json
[
  {
    "name": "Alice",
    "age": "25",
    "city": "New York"
  },
  {
    "name": "Bob",
    "age": "30",
    "city": "London"
  }
]
```

## JSON to CSV Example

### JSON Input

```json
[
  {
    "name": "Alice",
    "age": "25",
    "city": "New York"
  },
  {
    "name": "Bob",
    "age": "30",
    "city": "London"
  }
]
```

### CSV Output

```
name,age,city
Alice,25,New York
Bob,30,London
```

## Project Structure

```
csv-json-converter
│
├── index.html
├── style.css
└── script.js
```
