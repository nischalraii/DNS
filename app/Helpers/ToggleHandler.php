<?php

// app/Helpers/StatusHelper.php
namespace App\Helpers;

use Illuminate\Database\Eloquent\Model;

class ToggleHandler
{
    public static function toggleStatus(Model $model, $newStatus, $maxActive = null)
    {
        // Check if we need to enforce the max active limit
        if ($newStatus == 1 && $maxActive !== null) {
            $currentActiveCount = static::countActive($model);
            if ($currentActiveCount >= $maxActive) {
                return redirect()->back()->with('error',"Only {$maxActive} items can be active at a time");
            }
        }

        // Toggle the status
        $model->update(['status' => $newStatus]);
        $model->status = $newStatus;
        $model->save();
        return redirect()->back()->with('success','Status Updated Successfully!');
    }

    protected static function countActive(Model $model)
    {
        // Use the model class name to count active instances
        return $model::where('status', 1)->count();
    }
}