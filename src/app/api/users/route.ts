// Demo users ka temporary data
// Real project mein ye database se aayega
let users = [
  {
    id: 1,
    name: "Rahul",
    email: "rahul@example.com",
    role: "Admin",
  },
  {
    id: 2,
    name: "Amit",
    email: "amit@example.com",
    role: "User",
  },
];

// GET request handle karne wala function
export async function GET() {

  // Users data ko JSON response mein return karna
  return Response.json({
    success: true,
    message: "Users fetched successfully",
    data: users,
  });
}

// POST request handle karne wala function
export async function POST(request: Request) {

  // Request body se data read karna
  const body = await request.json();

  // Name aur email validate karna
  if (!body.name || !body.email) {
    return Response.json(
      {
        success: false,
        message: "Name and email are required",
      },
      {
        status: 400,
      }
    );
  }

  // Naya user create karna
  const newUser = {
    id: users.length + 1,
    name: body.name,
    email: body.email,
    role: body.role || "User",
  };

  // Temporary users array mein add karna
  users.push(newUser);

  // Created user return karna
  return Response.json(
    {
      success: true,
      message: "User created successfully",
      data: newUser,
    },
    {
      status: 201,
    }
  );
}