import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
  import { Badge } from '@/components/ui/badge';
  import { transactions, appointments } from '@/lib/data';
  import { DollarSign, CreditCard, Wallet, Calendar as CalendarIcon } from 'lucide-react';
  import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
  import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
  import { format } from 'date-fns';

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  const chartData = [
    { month: 'January', revenue: 1860, expenses: 800 },
    { month: 'February', revenue: 3050, expenses: 1200 },
    { month: 'March', revenue: 2370, expenses: 900 },
    { month: 'April', revenue: 730, expenses: 540 },
    { month: 'May', revenue: 2090, expenses: 1100 },
    { month: 'June', revenue: 2140, expenses: 1300 },
  ];
  
  const chartConfig = {
    revenue: {
      label: 'Revenue',
      color: 'hsl(var(--chart-2))',
    },
    expenses: {
      label: 'Expenses',
      color: 'hsl(var(--chart-5))',
    },
  } satisfies ChartConfig;
  

  export default function DashboardPage() {
    const totalRevenue = transactions.filter(t => t.type === 'revenue').reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const profit = totalRevenue - totalExpenses;

    return (
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Revenue</CardDescription>
                <CardTitle className="text-4xl">{formatCurrency(totalRevenue)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">+25% from last month</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Expenses</CardDescription>
                <CardTitle className="text-4xl">{formatCurrency(totalExpenses)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">+10% from last month</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Profit</CardDescription>
                <CardTitle className="text-4xl">{formatCurrency(profit)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">+30% from last month</div>
              </CardContent>
            </Card>
             <Card>
              <CardHeader className="pb-2">
                <CardDescription>Upcoming Appointments</CardDescription>
                <CardTitle className="text-4xl">{appointments.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">{appointments.filter(a => new Date(a.date) >= new Date()).length} in the next 7 days</div>
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
             <Card>
              <CardHeader>
                <CardTitle>Financial Overview</CardTitle>
                 <CardDescription>Revenue and expenses over the last 6 months.</CardDescription>
              </CardHeader>
              <CardContent>
                 <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                  <BarChart accessibilityLayer data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      tickMargin={10}
                      axisLine={false}
                    />
                     <YAxis tickFormatter={(value) => `$${value/1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your next scheduled meetings.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Client/Team</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointments.slice(0, 4).map(appointment => (
                      <TableRow key={appointment.id}>
                        <TableCell>
                          <div className="font-medium">{appointment.title}</div>
                        </TableCell>
                        <TableCell>{format(new Date(appointment.date), 'PPP')}</TableCell>
                        <TableCell>{appointment.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
    );
}
