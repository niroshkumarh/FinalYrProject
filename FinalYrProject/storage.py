import os
from werkzeug.utils import secure_filename

class LocalFileStorage:
    def __init__(self, base_dir='uploads'):
        self.base_dir = base_dir
        os.makedirs(self.base_dir, exist_ok=True)

    def save(self, file_storage, subdir=''):
        filename = secure_filename(file_storage.filename)
        dir_path = os.path.join(self.base_dir, subdir)
        os.makedirs(dir_path, exist_ok=True)
        file_path = os.path.join(dir_path, filename)
        file_storage.save(file_path)
        return file_path

    def get(self, filename, subdir=''):
        file_path = os.path.join(self.base_dir, subdir, filename)
        if os.path.exists(file_path):
            return file_path
        raise FileNotFoundError(f"File {filename} not found in {subdir}")

    def delete(self, filename, subdir=''):
        file_path = os.path.join(self.base_dir, subdir, filename)
        if os.path.exists(file_path):
            os.remove(file_path)
            return True
        return False

# Future: add S3FileStorage, AzureFileStorage classes with same interface 