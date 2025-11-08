import os
import json

def scan_folder(folder_path):
    """
    Scans all files in a folder and its subfolders and returns a list of file paths.

    :param folder_path: The folder to scan.
    :return: A list of file paths.
    """
    file_paths = []
    for root, _, files in os.walk(folder_path):
        for file in files:
            file_paths.append(os.path.join(root, file))
    return file_paths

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
    file_paths = scan_folder(folder_path)

    # Save to JSON file
    save_to_json(file_paths, output_file)

    print(f"File paths have been saved to {output_file}")

if __name__ == "__main__":
    main()
