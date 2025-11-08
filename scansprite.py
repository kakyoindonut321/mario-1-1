import os
import json
from PIL import Image

def scan_folder(folder_path):
    """
    Scans all image files in a folder and its subfolders, extracts their dimensions, 
    and returns a list of dictionaries with file path, width, and height.

    :param folder_path: The folder to scan.
    :return: A list of dictionaries with image metadata.
    """
    image_data = []
    for root, _, files in os.walk(folder_path):
        for file in files:
            file_path = os.path.join(root, file)
            try:
                with Image.open(file_path) as img:
                    width, height = img.size
                    image_data.append({
                        "path": file_path,
                        "width": width,
                        "height": height
                    })
            except Exception as e:
                print(f"Error processing file {file_path}: {e}")
    return image_data

def save_to_json(data, output_file):
    """
    Saves data to a JSON file.

    :param data: The data to save.
    :param output_file: The path to the output JSON file.
    """
    with open(output_file, 'w') as json_file:
        json.dump(data, json_file, indent=4)

def main():
    folder_path = input("Enter the path of the folder to scan: ")
    output_file = input("Enter the path for the output JSON file: ")

    # Scan the folder
    image_data = scan_folder(folder_path)

    # Save to JSON file
    save_to_json(image_data, output_file)

    print(f"Image metadata has been saved to {output_file}")

if __name__ == "__main__":
    main()
