<?php

namespace App\Helpers;

class LinksHandler
{
    public static function getLinks($paginatedData)
    {
        return [
            'first' => $paginatedData->url(1),
            'last' => $paginatedData->url($paginatedData->lastPage()),
            'prev' => $paginatedData->previousPageUrl(),
            'next' => $paginatedData->nextPageUrl(),
            'current' => $paginatedData->currentPage(),
            'total' => $paginatedData->total(),
            'perPage' => $paginatedData->perPage(),
        ];
    }
}
