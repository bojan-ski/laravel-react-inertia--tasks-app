<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Task;
use Illuminate\Http\RedirectResponse;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        // get user profile data
        $user = Auth::user();

        // get user tasks
        $userTasks = $user->userTasks()->latest()->paginate(12);

        // return inertia view
        return Inertia::render('task/Index', ['userTasks' => $userTasks]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('task/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        // validate form data
        $formData = $request->validate([
            'title' => 'required|string|min:2|max:48',
            'description' => 'required|string|min:10|max:500',
            'due_date' => 'required|string',
        ]);

        // get/set user ID 
        $formData['user_id'] = Auth::id();

        // set completed status
        $formData['completed'] = false;

        try {
            // create new listing in db
            Task::create($formData);

            // redirect user - with success msg 
            return redirect()->route('task.index')->with('success', 'New task created');
        } catch (\Exception $e) {
            dd($e);

            // redirect with error msg
            return back()->with('error', 'Create task error!');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
