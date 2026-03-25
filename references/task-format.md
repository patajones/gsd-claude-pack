# TASK-FORMAT.md - XML Task Format Reference

All tasks in PLAN.md use a standardized XML format that clearly defines what to do, which files to change, and how to verify completion.

## Basic Task Structure

```xml
<task>
  <name>Display name for the task</name>
  <type>[auto|checkpoint:decision|checkpoint:verification]</type>
  <files>
    <create>path/to/new/file.js</create>
    <edit>path/to/existing/file.js</edit>
    <delete>path/to/file/to/remove.js</delete>
  </files>
  <depends_on>Task N, Task M</depends_on>
  <action>Detailed instructions on what to do</action>
  <verify>How to verify the task is complete</verify>
  <done>What "done" looks like / success criteria</done>
</task>
```

## Field Reference

### `<name>` (Required)

Human-readable task name. Should be a verb + object structure.

Examples:
- "Create database schema for users"
- "Implement POST /api/articles endpoint"
- "Add email validation to signup form"
- "Fix race condition in async task"

### `<type>` (Optional, default: `auto`)

Type of task:

- **`auto`** (default): Regular implementation task. Execute the action as written.
- **`checkpoint:decision`**: A decision point. The action describes options to consider.
- **`checkpoint:verification`**: A verification point. The action describes what to verify.

**Usage:**
- Use `auto` for 90% of tasks (coding, writing, configuration)
- Use `checkpoint:decision` when the plan offers multiple valid approaches
- Use `checkpoint:verification` before moving to next phase

### `<files>` (Optional)

What files will be created, edited, or deleted.

**Children:**
- `<create>path/to/file</create>` - New file (must not exist)
- `<edit>path/to/file</edit>` - Modify existing file
- `<delete>path/to/file</delete>` - Remove a file

**Example:**
```xml
<files>
  <create>src/components/UserCard.tsx</create>
  <create>src/components/UserCard.test.tsx</create>
  <edit>src/index.tsx</edit>
  <delete>src/old-component.jsx</delete>
</files>
```

**Note:** This is informational - helps reviewers understand scope.

### `<depends_on>` (Optional)

Which other tasks must complete before this one starts.

**Format:**
- Single task: `<depends_on>Task 3</depends_on>`
- Multiple tasks: `<depends_on>Task 1, Task 2, Task 3</depends_on>`

**Example:**
```xml
<depends_on>Task 1, Task 2</depends_on>
```

**When to use:**
- Use when task A requires output from task B
- Use when task A modifies files that task B created
- Leave empty if task can start immediately

### `<action>` (Required)

Detailed instructions on what to do. This is the actual work description.

**Guidelines:**
- Be specific and actionable
- Include all necessary context (file names, API endpoints, parameters)
- Use numbered steps for multi-step tasks
- Include code examples when helpful
- Explain "why" for design decisions

**Examples:**

**Example 1: Database schema task**
```xml
<action>
  Create a PostgreSQL migration file that adds a `posts` table with:

  Columns:
  - id (BIGSERIAL, PRIMARY KEY)
  - user_id (BIGINT, NOT NULL, FOREIGN KEY → users.id)
  - title (VARCHAR(255), NOT NULL)
  - content (TEXT, NOT NULL)
  - published (BOOLEAN DEFAULT FALSE)
  - created_at (TIMESTAMP DEFAULT NOW())
  - updated_at (TIMESTAMP DEFAULT NOW())

  Add indexes:
  - INDEX ON user_id (for fast lookups by author)
  - INDEX ON created_at (for sorting by date)

  Use a migration tool (Flyway/Liquibase/Django migrations) to version the schema.
</action>
```

**Example 2: API endpoint task**
```xml
<action>
  Implement a RESTful API endpoint: GET /api/v1/posts/:postId

  Requirements:
  - Fetch post from database by ID
  - Return 404 if post not found
  - Return 200 with post JSON on success
  - Include fields: id, title, content, author_name, created_at
  - Support pagination: ?limit=10&offset=0 query params
  - Rate limit: 100 requests per minute per IP
  - Add request validation (postId must be numeric)

  Response format:
  ```json
  {
    "id": 123,
    "title": "Post Title",
    "content": "Post body...",
    "author_name": "John Doe",
    "created_at": "2024-01-15T10:30:00Z"
  }
  ```

  Error response (404):
  ```json
  {
    "error": "Post not found",
    "status": 404
  }
  ```
</action>
```

**Example 3: UI component task**
```xml
<action>
  Create a React component `UserProfile.tsx` that displays:
  - User avatar (from props.avatarUrl)
  - User name (from props.name)
  - User bio (from props.bio, max 500 chars)
  - Follow button (if not current user)
  - Edit button (if current user)

  Styling:
  - Use Tailwind CSS classes
  - Mobile responsive (below 640px: stack vertically)
  - Avatar should be circular, 64x64px
  - Component should be named `UserProfile` and exported as default

  Props interface:
  ```typescript
  interface UserProfileProps {
    id: string;
    name: string;
    bio: string;
    avatarUrl: string;
    isCurrentUser: boolean;
    onFollow?: () => void;
    onEdit?: () => void;
  }
  ```
</action>
```

### `<verify>` (Required)

How to verify the task is complete. This is the acceptance test.

**Guidelines:**
- List specific, measurable verification steps
- Include test commands if applicable
- Describe expected outcomes
- Include both positive cases (should work) and negative cases (shouldn't work)

**Examples:**

**Example 1: Verification for database task**
```xml
<verify>
  - Migration file exists in `src/migrations/`
  - Migration file is valid SQL
  - Can run migration: `npm run migrate` or equivalent
  - Table `posts` exists in database
  - All columns are present with correct types
  - Indexes are created (verify with `SHOW INDEXES FROM posts`)
  - Foreign key constraint exists (verify with DB schema tool)
</verify>
```

**Example 2: Verification for API endpoint**
```xml
<verify>
  - Endpoint responds to GET /api/v1/posts/123
  - Returns 200 with correct JSON structure
  - Test with valid ID: curl -s http://localhost:3000/api/v1/posts/1 | jq
  - Test with invalid ID: curl -s http://localhost:3000/api/v1/posts/999
    → Returns 404 with error message
  - Test pagination: curl -s 'http://localhost:3000/api/v1/posts/1?limit=5&offset=0'
    → Returns correct number of items
  - All fields present in response (id, title, content, author_name, created_at)
  - Date format is ISO 8601
  - Rate limiting is enforced (send 101 requests quickly, 101st returns 429)
  - Request validation: POST with string ID returns 400
</verify>
```

**Example 3: Verification for UI component**
```xml
<verify>
  - Component file created at `src/components/UserProfile.tsx`
  - Component compiles without errors
  - Component renders without errors when passed valid props
  - Avatar displays correctly (circular shape)
  - Follow button visible when isCurrentUser=false
  - Edit button visible when isCurrentUser=true
  - Responsive layout: Test with viewport widths [375px, 768px, 1280px]
  - No console warnings or errors
  - Component tests pass (if tests exist)
</verify>
```

### `<done>` (Required)

What "done" looks like. The final success criteria.

**Guidelines:**
- Be concise (1-3 sentences)
- Focus on the outcome, not the process
- Describe the user-facing or system-level impact

**Examples:**

```xml
<done>
  Users can create a new post by filling out a form and clicking "Publish".
  The post is saved to the database and appears on their profile immediately.
</done>
```

```xml
<done>
  The API endpoint is tested and working in development.
  It accepts requests, validates input, and returns proper responses for all cases.
</done>
```

```xml
<done>
  Database schema is versioned and can be deployed to production.
  New deployments automatically run the migration.
</done>
```

---

## Task Types: Detailed Examples

### 1. Regular Task (type: auto)

```xml
<task>
  <name>Create authentication middleware</name>
  <type>auto</type>
  <files>
    <create>backend/src/middleware/auth.js</create>
    <create>backend/src/middleware/auth.test.js</create>
  </files>
  <depends_on>Task 2 (User model created)</depends_on>
  <action>
    Create Express middleware that:
    1. Reads Authorization header (format: "Bearer TOKEN")
    2. Validates JWT token using jwt.verify()
    3. Extracts user_id from token payload
    4. Loads user from database
    5. Attaches user object to req.user
    6. Returns 401 if token invalid or expired
    7. Returns 403 if user not found

    Use the JWT_SECRET from environment variables.

    Example:
    ```javascript
    const auth = (req, res, next) => {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({error: 'No token'});

      try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(payload.user_id);
        next();
      } catch (err) {
        res.status(401).json({error: 'Invalid token'});
      }
    };
    ```
  </action>
  <verify>
    - Middleware file exists and exports a function
    - Can be used as Express middleware: app.use(auth)
    - Valid JWT tokens are accepted and user is loaded
    - Invalid tokens return 401
    - Missing tokens return 401
    - Test with: npm run test middleware/auth.test.js
    - All tests pass
  </verify>
  <done>
    Routes can now require authentication by using the middleware.
    Protected routes will have req.user set to the authenticated user.
  </done>
</task>
```

### 2. Decision Checkpoint (type: checkpoint:decision)

```xml
<task>
  <name>Decide: Store sessions in database or Redis?</name>
  <type>checkpoint:decision</type>
  <depends_on>Task 4 (User authentication complete)</depends_on>
  <action>
    Choose between two session storage approaches:

    **Option A: Database (PostgreSQL)**
    - Pros:
      - Simple setup, no additional infrastructure
      - Sessions persist to disk automatically
      - Easy to query/manage user sessions
    - Cons:
      - Slower than Redis (DB roundtrip)
      - Not ideal for high-traffic scenarios
      - Requires cleanup of expired sessions

    **Option B: Redis**
    - Pros:
      - Very fast (in-memory)
      - Automatic expiration (TTL)
      - Scales well for high traffic
      - Session replication across servers
    - Cons:
      - Requires Redis infrastructure
      - Sessions lost if Redis crashes (without persistence)
      - More complex setup

    **Context for decision:**
    - Expected traffic: [X users/day]
    - Session timeout: [X hours]
    - Scaling plans: [Will we need to scale?]
    - Team familiarity: [Which tech does team know better?]

    **Recommendation:** [What does the executor think is best?]
  </action>
  <verify>
    - Decision is documented clearly
    - Rationale is recorded (which option, why)
    - Trade-offs are understood
    - Next task is clear based on decision
  </verify>
  <done>
    The team agrees on session storage approach.
    Next task will implement the chosen solution.
  </done>
</task>
```

### 3. Verification Checkpoint (type: checkpoint:verification)

```xml
<task>
  <name>Verification: All Phase 1 acceptance criteria met</name>
  <type>checkpoint:verification</type>
  <depends_on>Task 8 (Last execution task)</depends_on>
  <action>
    Run through the complete verification checklist:

    **Functional Requirements:**
    - [ ] Users can sign up with email and password
    - [ ] Users can log in and receive JWT token
    - [ ] Users can view their profile
    - [ ] Users can create a post
    - [ ] Users can view all posts

    **Non-Functional Requirements:**
    - [ ] No console errors or warnings
    - [ ] All automated tests pass (npm test)
    - [ ] Code coverage > 80% (npm run coverage)
    - [ ] No TypeScript errors (npm run type-check)
    - [ ] API response time < 200ms for all endpoints

    **Code Quality:**
    - [ ] Code passes linter: npm run lint
    - [ ] Code is formatted: npm run format
    - [ ] No security vulnerabilities: npm audit

    **Acceptance Criteria (from requirements):**
    - [ ] REQ-001: Users can sign up
      ✓ Can create account with valid email
      ✓ Cannot create account with invalid email
      ✓ Cannot create account with password < 8 chars
    - [ ] REQ-002: Users can authenticate
      ✓ JWT token is issued on login
      ✓ Token is valid for 24 hours
      ✓ Token expires properly

    Document your findings in a verification report.
  </action>
  <verify>
    - All checklist items are verified
    - Any failures are documented with specifics
    - Test output is attached
    - Coverage report is generated
    - No blockers remain
  </verify>
  <done>
    Phase 1 is verified and ready to ship.
    All acceptance criteria are met.
  </done>
</task>
```

---

## Best Practices for Writing Good Tasks

### 1. One task = One outcome

Each task should produce a single, verifiable outcome. Don't bundle multiple unrelated items.

**Bad:**
```xml
<task>
  <name>Setup backend and database</name>
  <action>Install Node.js, create Express server, setup PostgreSQL, create migrations</action>
</task>
```

**Good:**
```xml
<task>
  <name>Initialize Express server</name>
  <action>Create Express app with basic routing</action>
</task>
<task>
  <name>Configure PostgreSQL connection</name>
  <action>Setup database connection pool</action>
</task>
```

### 2. Tasks should be completable in hours, not days

If a task will take more than 3-4 hours, break it into smaller tasks.

**Bad:**
```xml
<task>
  <name>Build entire user authentication system</name>
  <action>Implement signup, login, password reset, email verification, 2FA...</action>
</task>
```

**Good:**
```xml
<task>
  <name>Implement signup endpoint</name>
  <action>POST /api/auth/signup with email/password validation</action>
</task>
<task>
  <name>Implement login endpoint</name>
  <action>POST /api/auth/login returns JWT token</action>
  <depends_on>Task 1</depends_on>
</task>
<task>
  <name>Implement password reset</name>
  <action>POST /api/auth/forgot-password sends reset email</action>
  <depends_on>Task 2</depends_on>
</task>
```

### 3. Provide concrete examples

Instead of vague instructions, show examples of what the code/output should look like.

**Bad:**
```xml
<action>
  Create an API endpoint that handles user requests.
</action>
```

**Good:**
```xml
<action>
  Create a GET /api/users/:id endpoint that:
  - Accepts userId as path parameter
  - Returns 404 if user not found
  - Returns 200 with user object (id, name, email, created_at)

  Example response:
  ```json
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-01-15T10:30:00Z"
  }
  ```
</action>
```

### 4. Be explicit about files

Always list the files that will be created, modified, or deleted. This helps reviewers understand scope.

**Good:**
```xml
<files>
  <create>src/api/handlers/getUserById.ts</create>
  <create>src/api/handlers/getUserById.test.ts</create>
  <edit>src/api/routes.ts</edit>
</files>
```

### 5. Document dependencies clearly

If a task depends on another, make it explicit with `<depends_on>`.

```xml
<depends_on>Task 1, Task 3</depends_on>
```

### 6. Verification should be testable

Verification should list concrete steps someone can take to verify completion.

**Bad:**
```xml
<verify>
  Make sure it works
</verify>
```

**Good:**
```xml
<verify>
  - npm test passes (4/4 tests)
  - curl -s http://localhost:3000/api/users/1 returns 200
  - Invalid user ID returns 404
  - Response matches schema in OpenAPI spec
</verify>
```

### 7. Decision checkpoints should be balanced

Present multiple valid options without bias. Let the team decide.

**Bad:**
```xml
<task>
  <name>Decide to use React (best option)</name>
  <action>Obviously we should use React because it's popular</action>
</task>
```

**Good:**
```xml
<task>
  <name>Decide: Client framework (React vs Vue vs Svelte)</name>
  <action>
    Consider these options:

    **Option A: React**
    - Largest ecosystem
    - Steeper learning curve
    - Better for large teams

    **Option B: Vue**
    - Gentle learning curve
    - Smaller ecosystem
    - Faster to prototype

    **Option C: Svelte**
    - Most productive per feature
    - Smaller community
    - Compile-time optimizations

    Decide based on: team skills, project complexity, maintenance load
  </action>
</task>
```

---

## Executable Task Template

Copy this template when creating new tasks:

```xml
<task>
  <name>[Action verb]: [What gets built]</name>
  <type>auto</type>
  <files>
    <create>[path/to/new/file]</create>
    <edit>[path/to/existing/file]</edit>
  </files>
  <depends_on>[Task N]</depends_on>
  <action>
    [Detailed instructions on what to do]

    [Include code examples if helpful]
    [Explain any tricky parts]
  </action>
  <verify>
    - [Verification step 1]
    - [Verification step 2]
    - [Verification step 3]
  </verify>
  <done>
    [One sentence: what success looks like]
  </done>
</task>
```

---

## Common Pitfalls

| Pitfall | Problem | Fix |
|---------|---------|-----|
| Task too vague | Executor doesn't know what to do | Add concrete examples and expected output |
| Task too big | Takes too long, hard to verify | Break into 2-3 smaller tasks |
| No verification steps | Can't tell when done | List specific steps: test commands, curl requests, etc. |
| Circular dependencies | Task A depends on B depends on A | Map out dependency tree; reorder tasks |
| Missing context | Executor doesn't understand why | Add "why this task matters" in action or depends_on |
| No file changes listed | Reviewer doesn't know scope | Always fill in `<files>` section |
