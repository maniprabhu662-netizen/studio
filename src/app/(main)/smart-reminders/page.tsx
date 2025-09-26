import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { appointments } from '@/lib/data';
import { SmartRemindersWidget } from './smart-reminders-widget';
import { format } from 'date-fns';
import { Calendar } from 'lucide-react';

export default function SmartRemindersPage() {
  const upcomingAppointments = appointments
    .filter(app => new Date(app.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Smart Reminders</CardTitle>
        <CardDescription>
          Get AI-powered suggestions and to-dos for your upcoming appointments.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {upcomingAppointments.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {upcomingAppointments.map((app) => (
              <AccordionItem value={app.id} key={app.id}>
                <AccordionTrigger>
                  <div className="flex flex-col items-start text-left">
                    <p className="font-semibold">{app.title}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {format(new Date(app.date), 'PPPP')} at {app.time}
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                   <p className="text-sm text-muted-foreground mb-4">{app.details}</p>
                   <SmartRemindersWidget appointmentDetails={app.details} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <p className="text-muted-foreground text-center py-4">
            No upcoming appointments.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
