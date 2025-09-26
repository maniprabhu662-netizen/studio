'use client';

import * as React from 'react';
import { add, format, isSameDay, startOfDay } from 'date-fns';
import { appointments as allAppointments } from '@/lib/data';
import type { Appointment } from '@/lib/types';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { SmartMeetingWidget } from './smart-meeting-widget';

export default function CalendarPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);

  React.useEffect(() => {
    if (date) {
      const startOfSelectedDay = startOfDay(date);
      const filteredAppointments = allAppointments.filter(app =>
        isSameDay(new Date(app.date), startOfSelectedDay)
      );
      setAppointments(filteredAppointments);
    }
  }, [date]);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
            <CardContent className="p-2">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="p-0"
                    classNames={{
                        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                        month: "space-y-4 w-full",
                        table: "w-full border-collapse space-y-1",
                        head_row: "flex justify-around",
                        row: "flex w-full mt-2 justify-around",
                      }}
                />
            </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Appointments</CardTitle>
            <CardDescription>{date ? format(date, 'PPP') : 'Select a date'}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {appointments.length > 0 ? (
              appointments.map(app => (
                <Dialog key={app.id}>
                    <DialogTrigger asChild>
                        <button className="text-left w-full p-3 rounded-lg hover:bg-muted transition-colors border">
                            <p className="font-semibold text-primary">{app.time}</p>
                            <p className="font-medium">{app.title}</p>
                        </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>{app.title}</DialogTitle>
                            <DialogDescription>{format(new Date(app.date), 'PPPP')} at {app.time}</DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-4">
                           <p className="text-sm text-muted-foreground">{app.details}</p>
                           <SmartMeetingWidget appointmentDetails={app.details} />
                        </div>
                    </DialogContent>
                </Dialog>

              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">No appointments for this day.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
