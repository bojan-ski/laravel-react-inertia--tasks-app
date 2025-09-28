<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Display user profile page
     */
    public function index(): Response
    {
        // get user profile data
        $user = Auth::user();

        // return inertia view
        return Inertia::render('profile/Index', ['user' => $user,]);
    }

    /**
     * Delete user account
     */
    public function destroy(Request $request): RedirectResponse
    {
        try {
            // get user
            $user = Auth::user();

            // delete user from db
            $user->delete();

            // logout user
            Auth::logout();

            // invalidate session
            $request->session()->invalidate();

            // regenerate the csrf token
            $request->session()->regenerateToken();

            // redirect with success msg
            return redirect()->route('home')->with('success', 'Your account has been deleted.');
        } catch (\Exception $e) {
            // redirect with error msg
            return back()->with('error', 'Delete account error!');
        }
    }
}
