<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('login/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        // dd($request);

        // check user provided credentials
        $formData = $request->validate([
            'email' => 'required|string|email|max:48',
            'password' => 'required|string'
        ]);

        // if all is good - login user
        if (Auth::attempt($formData)) {
            $request->session()->regenerate();

            // redirect user - with success msg 
            return redirect()->route('home')->with('success', 'You have logged in');
        }

        // if bad credentials - redirect user with error msg
        return back()->withErrors([
            'email' => 'Bad credentials',
            'password' => 'Bad credentials'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request): RedirectResponse
    {
        // logout user
        Auth::logout();

        // invalidate session
        $request->session()->invalidate();

        // regenerate the csrf token
        $request->session()->regenerateToken();

        // redirect user
        return redirect()->route('home')->with('success', 'You have logged out!');
    }
}
