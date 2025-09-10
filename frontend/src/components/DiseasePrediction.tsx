import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, AlertCircle, Pill, Heart, Utensils, Activity } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PredictionResult {
  disease: string;
  description: string;
  precautions: string[];
  medications: string[];
  diets: string[];
  workout: string[];
}

const DiseasePrediction = () => {
  const [symptoms, setSymptoms] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!symptoms.trim()) {
      setMessage('Please enter at least one symptom');
      toast({
        title: "Missing Information",
        description: "Please enter your symptoms to get a prediction",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    setMessage('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms })
      });

      if (!response.ok) throw new Error('Failed to get prediction');

      const prediction: PredictionResult = await response.json();
      setResult(prediction);

      toast({
        title: "Prediction Complete",
        description: `Predicted condition: ${prediction.disease}`,
      });
    } catch (error) {
      console.error(error);
      setMessage('An error occurred while processing your request. Please try again.');
      toast({
        title: "Error",
        description: "Failed to get prediction. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary shadow-medical mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Disease Prediction System
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Enter your symptoms separated by commas to get an AI-powered health prediction with recommendations
          </p>
        </div>

        {/* Prediction Form */}
        <Card className="bg-gradient-card shadow-card-medical border-border/50">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-medical-primary">
              Symptom Analysis
            </CardTitle>
            <CardDescription className="text-center">
              Describe your symptoms clearly for accurate prediction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="symptoms" className="text-sm font-medium text-foreground">
                  Select Symptoms (comma separated):
                </label>
                <Input
                  id="symptoms"
                  name="symptoms"
                  type="text"
                  placeholder="e.g. itching, skin_rash, fever, headache"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="bg-input/50 border-border/50 focus:border-medical-primary transition-colors"
                  disabled={isLoading}
                />
              </div>
              
              <Button
                type="submit"
                variant="predict"
                size="lg"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing Symptoms...
                  </>
                ) : 'Predict Disease'}
              </Button>
            </form>

            {message && (
              <div className="mt-4 p-3 rounded-lg bg-medical-warning/10 border border-medical-warning/20 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-medical-warning" />
                <p className="text-medical-warning text-sm">{message}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <div className="animate-fade-in space-y-4">
            <Card className="bg-gradient-card shadow-card-medical border-medical-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl text-medical-primary flex items-center gap-2">
                  <Heart className="w-6 h-6" />
                  Predicted Disease: {result.disease}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground leading-relaxed">{result.description}</p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="bg-gradient-card shadow-card-medical border-medical-success/20">
                <CardHeader>
                  <CardTitle className="text-medical-success flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Precautions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.precautions.map((precaution, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-success mt-2 flex-shrink-0" />
                        {precaution}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card-medical border-medical-secondary/20">
                <CardHeader>
                  <CardTitle className="text-medical-secondary flex items-center gap-2">
                    <Pill className="w-5 h-5" />
                    Medications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.medications.map((med, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-secondary mt-2 flex-shrink-0" />
                        {med}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card-medical border-medical-warning/20">
                <CardHeader>
                  <CardTitle className="text-medical-warning flex items-center gap-2">
                    <Utensils className="w-5 h-5" />
                    Dietary Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.diets.map((diet, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-warning mt-2 flex-shrink-0" />
                        {diet}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card-medical border-medical-primary/20">
                <CardHeader>
                  <CardTitle className="text-medical-primary flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Exercise Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.workout.map((work, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical-primary mt-2 flex-shrink-0" />
                        {work}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-medical-danger/5 border-medical-danger/20">
              <CardContent className="pt-6">
                <p className="text-sm text-medical-danger text-center">
                  <strong>Medical Disclaimer:</strong> This prediction is for informational purposes only. 
                  Always consult with a qualified healthcare professional for proper medical diagnosis and treatment.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiseasePrediction;
