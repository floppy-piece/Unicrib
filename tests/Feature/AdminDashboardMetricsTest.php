<?php

namespace Tests\Feature;

use App\Models\Payment;
use App\Models\Property;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminDashboardMetricsTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_view_dashboard_and_site_metrics()
    {
        $admin = User::factory()->create([
            'category' => 'admin',
        ]);

        $landlord = User::factory()->create([
            'category' => 'landlord',
        ]);

        $student = User::factory()->create([
            'category' => 'student',
        ]);

        Property::factory()->create([
            'landlord_id' => $landlord->id,
            'is_verified' => true,
        ]);

        Payment::create([
            'user_id' => $student->id,
            'reference' => 'REF-TEST-12345',
            'amount' => 50000, // 500 KES in cents
            'currency' => 'KES',
            'status' => 'success',
        ]);

        $response = $this->actingAs($admin)->get(route('admin.dashboard'));

        $response->assertStatus(200);
        $response->assertSee('Admin Command Center & Site Metrics');
        $response->assertSee('Total Revenue');
        $response->assertSee('500.00'); // KSh 500.00
        $response->assertSee('Total Users');
        $response->assertSee('Properties');
        $response->assertSee('Bookings');
    }

    public function test_student_cannot_access_admin_dashboard()
    {
        $student = User::factory()->create([
            'category' => 'student',
        ]);

        $response = $this->actingAs($student)->get(route('admin.dashboard'));

        $response->assertRedirect();
    }

    public function test_guest_cannot_access_admin_dashboard()
    {
        $response = $this->get(route('admin.dashboard'));

        $response->assertRedirect(route('login'));
    }
}
