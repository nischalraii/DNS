<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SingleColumn extends Model
{
    //
    protected $fillable = ['type','content'];

    public static function getPrivacyPolicy(){
        return SingleColumn::where('type','privacy')->first();
    }

    public static function getTermsAndCondition(){
        return SingleColumn::where('type','terms')->first();
    }

    public static function getReturnPolicy(){
        return SingleColumn::where('type','return')->first();
    }
}
