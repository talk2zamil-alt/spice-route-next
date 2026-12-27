export async function GET() {
  console.log("Someone visited the bookings API");

  return Response.json({
    message: "The Spice Route kitchen is awake",
    time: new Date().toISOString(),
  });
}