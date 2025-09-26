'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { meetingSmartReminders } from '@/ai/flows/meeting-smart-reminders';
import { Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

interface SmartRemindersWidgetProps {
  appointmentDetails: string;
}

export function SmartRemindersWidget({ appointmentDetails }: SmartRemindersWidgetProps) {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setLoading(true);
    setSuggestions(null);
    try {
      const result = await meetingSmartReminders({ appointmentDetails });
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('AI suggestion failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get AI suggestions. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 pt-4">
      <Button onClick={handleGetSuggestions} disabled={loading}>
        <Lightbulb className="mr-2 h-4 w-4" />
        Get Smart Reminder
      </Button>
      {loading && (
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      )}
      {suggestions && (
        <Alert>
          <Lightbulb className="h-4 w-4" />
          <AlertTitle>Smart Reminder</AlertTitle>
          <AlertDescription>
            <ul className="list-disc pl-5 space-y-1 whitespace-pre-line">
              {suggestions.split('\n').filter(s => s.trim().length > 0).map((suggestion, index) => (
                <li key={index}>{suggestion.replace(/^- /, '')}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
