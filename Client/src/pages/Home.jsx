import React from 'react';
// Assuming your Navbar is styled with Tailwind, or is a shadcn/ui 'Menubar' or similar
import Navbar from '../component/Navbar'; 

// Import shadcn/ui components - these imports assume you have installed them
// using the shadcn CLI (e.g., 'npx shadcn-ui add button card badge')
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { CheckCircle, Target, Heart, Shield } from 'lucide-react'; // Example icons from lucide-react
import { useSelector } from 'react-redux';

// --- Main Component ---
export default function Home() {
  const user = useSelector((state) => state.authentication.user)
  return (
    <>
      {/* Navbar is typically sticky or fixed at the top, but we'll place it here */}
      <Navbar />

      {/* Main Landing Page Content Wrapper */}
      <main className="min-h-screen bg-gray-50">
        
        {/* === 1. Hero Section === */}
        <section className="py-20 md:py-32 bg-white text-center shadow-lg border-b border-green-100">
          <div className="container mx-auto px-4 max-w-5xl">
            <Badge variant="secondary" className="mb-4 bg-green-100 text-green-700">
              Introducing Health Mate Pro
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-4">
              Your <span className="text-green-600">Health</span>, Simplified.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Track fitness, monitor vitals, and get personalized coaching, all in one intelligent app designed for your wellness journey.
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white shadow-lg">
                Start 7-Day Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50">
                Learn More
              </Button>
            </div>
          </div>
        </section>

        {/* === 2. Core Features Section === */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Features Designed for You
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature Card 1 */}
              <Card className="hover:shadow-xl transition-shadow border-t-4 border-green-500">
                <CardHeader>
                  <Heart className="w-8 h-8 text-green-600 mb-2" />
                  <CardTitle>Vitals Monitoring</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Connect your wearables to track heart rate, sleep quality, and activity levels in real-time.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature Card 2 */}
              <Card className="hover:shadow-xl transition-shadow border-t-4 border-green-500">
                <CardHeader>
                  <Target className="w-8 h-8 text-green-600 mb-2" />
                  <CardTitle>Personalized Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Set measurable fitness and nutrition goals with AI-driven recommendations and progress tracking.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Feature Card 3 */}
              <Card className="hover:shadow-xl transition-shadow border-t-4 border-green-500">
                <CardHeader>
                  <Shield className="w-8 h-8 text-green-600 mb-2" />
                  <CardTitle>Data Privacy & Security</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Your health data is encrypted and kept private. We prioritize security above all else.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* === 3. Value Proposition / Testimonial Section === */}
        <section className="py-20 bg-green-600 text-white">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <blockquote className="text-2xl italic mb-6">
              "Since using Health Mate, I've hit my weight loss goal and feel more energized than ever. The daily reminders are a lifesaver!"
            </blockquote>
            <p className="font-semibold text-lg">— Sarah M., Verified User</p>
          </div>
        </section>

        {/* === 4. Final Call to Action (CTA) Section === */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to take control of your well-being?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Download Health Mate today and join a community committed to a healthier life.
            </p>
            <div className="flex justify-center space-x-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white shadow-xl">
                Get the App Now
                <CheckCircle className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}