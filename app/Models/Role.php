<?php

namespace App\Models;

use Laratrust\Models\Role as RoleModel;
use Illuminate\Support\Str;

class Role extends RoleModel
{
    protected $fillable = [
        'name',
        'display_name',
        'description',
        'status',
    ];

    public $guarded = [];

    public static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            $model->key = Str::uuid();
        });
    }

    public static function findFromKey($key)
    {
        return Role::where('key', $key)->first();
    }
}
