<?php

namespace App\Http\Controllers;

use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Response;

class PdfGeneratorController extends Controller
{
    public function index(string $id): Response
    {
        $user = User::findOrFail(id: $id);

        $data = [
            'id' => $id,
            'name' => $user->name,
            'surname' => $user->surname,
            'email' => $user->email,
            'regDate' => $user->created_at,
            'updDate' => $user->updated_at
        ];
        $pdf = PDF::loadView(view: 'resume', data: $data);

        return $pdf->stream(filename: 'resume.pdf');
    }
}
