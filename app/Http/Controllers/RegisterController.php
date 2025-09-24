<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\User;

class RegisterController extends Controller
{
    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('register/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        // check new user data
        $formData = $request->validate([
            'name' => 'required|string|max:48',
            'email' => 'required|string|email|max:48|unique:users',
            'password' => 'required|string|min:6|confirmed',
        ]);

        try {
            // hash password
            $formData['password'] = Hash::make($formData['password']);

            // create new user/account in db
            User::create($formData);

            // redirect user - with success msg 
            return redirect()->route('login.create')->with('success', 'Account created. You can login now.');
        } catch (\Exception $e) {
            // redirect user - with error msg
            return back()->with('error', 'There was an error creating your account!');
        }
    }
}
