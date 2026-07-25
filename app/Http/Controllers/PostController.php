<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        return Post::all();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|max:255',
            'content' => 'required'
        ]);

        // return 'Data Validation Success';

        // Save Data to the model -> database
        $post = Post::create($data);

        return ['store_post' => $post];
    }

    public function show(int $post_id)
    {
        // Fetch specific record
        $post = Post::findOrFail($post_id);

        return $post;
    }

    public function edit() {}

    public function update(Request $request, int $post_id)
    {
        $data = $request->validate([
            'title' => 'required|max:255',
            'content' => 'required',
        ]);

        $post = Post::findOrFail($post_id);
        $post->update($data);

        return $post;
    }

    public function delete(int $post_id)
    {
        $post = Post::findOrFail($post_id);
        $post->delete();

        return "Post ID #{$post_id} deleted successfully!";
    }
}
