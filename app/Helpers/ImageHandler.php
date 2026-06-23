<?php

namespace App\Helpers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class ImageHandler
{
    // Existing upload method
    public static function upload($image, $directory = 'images')
    {
        // Start the transaction
        DB::beginTransaction();
        try {
            // Debug the uploaded file

            // Generate a random 8-character string for the filename
            $randomString = Str::random(8);

            // Determine the image extension based on the MIME type
            $extension = $image->getClientOriginalExtension() ?: 'png'; // Default to png if no extension

            // Define the filename with random string and extension
            $imageName = $randomString . '.' . $extension;

            // Define the full path where the image will be saved
            $path = public_path($directory);

            // Ensure the directory exists, if not create it
            if (!is_dir($path)) {
                mkdir($path, 0755, true);
            }

            // Move the image to the target directory
            $image->move($path, $imageName);

            // Commit the transaction
            DB::commit();

            // Return the relative path to the image
            return $imageName;
        } catch (\Exception $e) {
            // Rollback the transaction on error
            DB::rollBack();

            // Optionally log the error or handle it as needed
            Log::error('Image upload failed: ' . $e->getMessage());

            // Rethrow the exception or return an error response
            throw $e; // or return response()->json(['error' => 'Image upload failed'], 500);
        }
    }


    public static function update($oldImage, $newImage,) {
        self::delete($oldImage);
        return self::upload($newImage);
    }

    public static function delete($imageName)
    {
        if ($imageName) {
            $fullPath = public_path('images/' . $imageName);
            if (file_exists($fullPath)) {
                return unlink($fullPath); // Delete the file and return true
            }
        }
        return false; // Return false if the file doesn't exist or if there's no path
    }

    public static function trash($imageName)
    {
        // Define the source and destination paths
        $sourcePath = public_path('images/' . $imageName);
        $destinationPath = public_path('trashedImages');

        // Ensure the trashedImages directory exists
        if (!is_dir($destinationPath)) {
            mkdir($destinationPath, 0755, true);
        }

        // Move the image from the source to the destination
        if (file_exists($sourcePath)) {
            rename($sourcePath, $destinationPath . '/' . $imageName);
        } else {
            return 'Image not found.';
        }

        // Return the relative path to the trashed image
        return 'trashedImages/' . $imageName;
    }

    public static function restoreTrashed($imageName)
    {
        // Define the source and destination paths
        $sourcePath = public_path('trashedImages/' . $imageName);
        $destinationPath = public_path('images');

        // Ensure the destination directory exists
        if (!is_dir($destinationPath)) {
            if (!mkdir($destinationPath, 0755, true) && !is_dir($destinationPath)) {
                return 'Failed to create destination directory.';
            }
        }

        // Check if the source file exists
        if (file_exists($sourcePath)) {
            // Attempt to move the file
            if (!rename($sourcePath, $destinationPath . '/' . $imageName)) {
                // Fallback to copy and delete if rename fails
                if (!copy($sourcePath, $destinationPath . '/' . $imageName)) {
                    return 'Failed to move the image.';
                }
                unlink($sourcePath); // Delete the original file
            }
        } else {
            return 'Image not found.';
        }

        // Return the relative path to the restored image
        return 'images/' . $imageName;
    }


    public static function deleteTrashed($imageName)
    {
        if ($imageName) {
            $fullPath = public_path('trashedImages/' . $imageName);
            if (file_exists($fullPath)) {
                return unlink($fullPath); // Delete the file and return true
            }
        }
        return false; // Return false if the file doesn't exist or if there's no path
    }
}
