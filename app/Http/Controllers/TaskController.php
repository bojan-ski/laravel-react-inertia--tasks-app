<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Task;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        // get user tasks
        $query = $request->user()->userTasks()->latest();

        // filter feature
        if ($request->has('status') && $request->status !== 'all') {
            $formData = $request->validate([
                'status' => 'required|string|in:all,1,0'
            ]);

            $query->where('completed', $formData);
        }

        // get user tasks 
        $userTasks = $query->paginate(12)->withQueryString();

        // return inertia view
        return Inertia::render('task/Index', [
            'userTasks' => $userTasks,
            'filters' => $request->only('status'),
        ]);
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
            // redirect with error msg
            return back()->with('error', 'Create task error!');
        }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Task $task): Response
    {
        return Inertia::render('task/Edit', ['task' => $task]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Task $task): RedirectResponse
    {
        // validate form data
        $formData = $request->validate([
            'title' => 'required|string|min:2|max:48',
            'description' => 'required|string|min:10|max:500',
            'due_date' => 'required|string',
        ]);

        try {
            // update task 
            $task->update($formData);

            // redirect with success msg 
            return redirect()->route('task.index')->with('success', 'Task updated');
        } catch (\Exception $e) {
            // redirect with error msg
            return back()->with('error', 'Update task error!');
        }
    }

    /**
     * Update task status
     */
    public function status(Request $request, Task $task): RedirectResponse
    {
        $formData = $request->validate([
            'completed' => 'required|in:1,0',
        ]);

        try {
            $task->update(['completed' => $formData['completed']]);

            return back()->with('success', 'Task status updated');
        } catch (\Exception $e) {
            return back()->with('error', 'Update task status error!');
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task): RedirectResponse
    {
        try {
            // delete from db
            $task->delete();

            // redirect with success msg           
            return back()->with('success', 'Task deleted.');
        } catch (\Exception $e) {
            // redirect with error msg
            return back()->with('error', 'Delete task error!');
        }
    }
}
