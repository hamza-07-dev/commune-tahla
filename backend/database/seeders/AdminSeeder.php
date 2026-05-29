<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Service;
use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        /*
        |----------------------------------------------------------------------
        | Admin Account
        |----------------------------------------------------------------------
        */
        User::firstOrCreate(
            ['email' => 'admin@commune.local'],
            [
                'name'     => 'Administrator',
                'password' => Hash::make('admin123'),
                'role'     => 'admin',
            ]
        );

        /*
        |----------------------------------------------------------------------
        | Demo User Account
        |----------------------------------------------------------------------
        */
        User::firstOrCreate(
            ['email' => 'user@commune.local'],
            [
                'name'     => 'Jane Resident',
                'password' => Hash::make('user123'),
                'role'     => 'user',
            ]
        );

        /*
        |----------------------------------------------------------------------
        | Seed Categories
        |----------------------------------------------------------------------
        */
        $categories = [
            'Community News',
            'Events & Activities',
            'Infrastructure',
            'Health & Safety',
            'Environment',
        ];

        foreach ($categories as $name) {
            Category::firstOrCreate(['name' => $name]);
        }

        /*
        |----------------------------------------------------------------------
        | Seed Services
        |----------------------------------------------------------------------
        */
        $services = [
            [
                'title'       => 'Water Supply Repair',
                'description' => 'Report and request maintenance for water supply issues in your unit or communal areas.',
            ],
            [
                'title'       => 'Electricity & Lighting',
                'description' => 'Report electrical faults, broken lights, or power outages in shared spaces.',
            ],
            [
                'title'       => 'Waste Management',
                'description' => 'Schedule waste collection or report overflow of communal bins.',
            ],
            [
                'title'       => 'Noise Complaint',
                'description' => 'File a formal noise complaint about a neighbouring unit or communal area.',
            ],
            [
                'title'       => 'Green Space Maintenance',
                'description' => 'Request trimming, cleaning, or maintenance of parks and green areas.',
            ],
        ];

        foreach ($services as $service) {
            Service::firstOrCreate(
                ['title' => $service['title']],
                ['description' => $service['description']]
            );
        }

        $this->command->info('✅ Admin, demo user, categories, and services seeded.');
    }
}