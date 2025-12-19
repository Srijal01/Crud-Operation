import usersStore from '../../lib/usersData';

/**
 * GET /api/users
 * Retrieves all users
 */
export async function GET() {
  try {
    const users = usersStore.getAll();
    return Response.json(users, {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return Response.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/users
 * Creates a new user
 * Body: { name: string, email: string }
 */
export async function POST(request) {
  try {
    const body = await request.json();

    // Validate input
    if (!body.name || !body.email) {
      return Response.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    if (body.name.trim().length < 2) {
      return Response.json(
        { error: 'Name must be at least 2 characters' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return Response.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check for duplicate email
    if (usersStore.emailExists(body.email)) {
      return Response.json(
        { error: 'Email already exists' },
        { status: 409 }
      );
    }

    const newUser = {
      id: Date.now(),
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
    };

    usersStore.addUser(newUser);

    return Response.json(newUser, {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error creating user:', error);
    return Response.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}
