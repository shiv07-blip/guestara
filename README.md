# Guestara Menu Backend

A RESTful API backend application for managing menu items, categories, and subcategories. Built with Node.js, Express, and MongoDB.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)

## Prerequisites

Before running this application, ensure you have the following installed:

- Node.js (version 14 or higher)
- npm (Node Package Manager) or yarn
- MongoDB (local installation or MongoDB Atlas account)

## Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd guestara-menu-backend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

## Environment Setup

1. Create a `.env` file in the root directory of the project.

2. Add the following environment variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   ```

   Example for local MongoDB:
   ```
   MONGO_URI=mongodb://localhost:27017/guestara-menu
   PORT=3000
   ```

   Example for MongoDB Atlas:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/guestara-menu?retryWrites=true&w=majority
   PORT=3000
   ```

3. Replace `your_mongodb_connection_string` with your actual MongoDB connection string.

## Running the Application

### Development Mode

To run the application in development mode with auto-reload (using nodemon):

```bash
npm run dev
```

### Production Mode

To run the application in production mode:

```bash
npm start
```

The server will start on the port specified in your `.env` file (default: 3000). You should see:
- "MongoDB Connected Successfully" message if the database connection is successful
- "Server running on port 3000" (or your specified port)

Visit `http://localhost:3000` in your browser to verify the server is running. You should see: "Guestara Menu API is running"

## API Endpoints

All endpoints are prefixed with `/api/menu`.

### Categories

#### Create a Category
- **POST** `/api/menu/category`
- **Body**: 
  ```json
  {
    "name": "Category Name",
    "image": "image-url",
    "description": "Category description",
    "taxApplicability": true,
    "tax": 10,
    "taxType": "percentage"
  }
  ```

#### Get All Categories
- **GET** `/api/menu/category`
- Returns: Array of all categories

#### Find Category by ID or Name
- **GET** `/api/menu/category/find?id=<category_id>` or `/api/menu/category/find?name=<category_name>`
- Returns: Single category object

#### Update a Category
- **PUT** `/api/menu/category/:id`
- **Body**: JSON object with fields to update
- Returns: Updated category object

### SubCategories

#### Create a SubCategory
- **POST** `/api/menu/subcategory`
- **Body**: 
  ```json
  {
    "categoryId": "parent_category_id",
    "name": "SubCategory Name",
    "image": "image-url",
    "description": "SubCategory description",
    "taxApplicability": true,
    "tax": 10
  }
  ```
- **Note**: If `taxApplicability` or `tax` are not provided, they will be inherited from the parent category.

#### Get All SubCategories
- **GET** `/api/menu/subcategory`
- Returns: Array of all subcategories

#### Get SubCategories by Category
- **GET** `/api/menu/subcategory/category/:categoryId`
- Returns: Array of subcategories for the specified category

#### Find SubCategory by ID or Name
- **GET** `/api/menu/subcategory/find?id=<subcategory_id>` or `/api/menu/subcategory/find?name=<subcategory_name>`
- Returns: Single subcategory object

#### Update a SubCategory
- **PUT** `/api/menu/subcategory/:id`
- **Body**: JSON object with fields to update
- Returns: Updated subcategory object

### Items

#### Create an Item
- **POST** `/api/menu/item`
- **Body**: 
  ```json
  {
    "categoryId": "category_id",
    "subCategoryId": "subcategory_id",
    "name": "Item Name",
    "image": "image-url",
    "description": "Item description",
    "taxApplicability": true,
    "tax": 10,
    "baseAmount": 100,
    "discount": 10
  }
  ```
- **Note**: `totalAmount` is automatically calculated as `baseAmount - discount` on save.

#### Get All Items
- **GET** `/api/menu/item`
- Returns: Array of all items

#### Get Items by Category
- **GET** `/api/menu/item/category/:categoryId`
- Returns: Array of items for the specified category

#### Get Items by SubCategory
- **GET** `/api/menu/item/subcategory/:subCategoryId`
- Returns: Array of items for the specified subcategory

#### Find Item by ID or Name
- **GET** `/api/menu/item/find?id=<item_id>` or `/api/menu/item/find?name=<item_name>`
- Returns: Single item object
- **Note**: Name search is case-insensitive and uses regex matching.

#### Update an Item
- **PUT** `/api/menu/item/:id`
- **Body**: JSON object with fields to update
- **Note**: If `baseAmount` and `discount` are provided, `totalAmount` will be automatically recalculated.
- Returns: Updated item object

### Search

#### Search Items by Name
- **GET** `/api/menu/search?name=<search_term>`
- Returns: Array of items matching the search term (case-insensitive)
- Example: `/api/menu/search?name=pizza`

## Project Structure

```
guestara-menu-backend/
├── models/
│   ├── Category.js          # Category model schema
│   ├── SubCategory.js        # SubCategory model schema
│   └── Item.js              # Item model schema
├── routes/
│   └── menuRoutes.js        # All menu-related API routes
├── server.js                # Main server file and entry point
├── package.json             # Project dependencies and scripts
├── package-lock.json        # Dependency lock file
└── README.md               # Project documentation
```

## Technologies Used

- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling for Node.js
- **dotenv**: Environment variable management
- **body-parser**: Middleware for parsing request bodies
- **nodemon**: Development tool for auto-reloading the server

## Data Models

### Category
- `name` (String, required): Category name
- `image` (String): Image URL
- `description` (String): Category description
- `taxApplicability` (Boolean, required): Whether tax applies
- `tax` (Number): Tax amount
- `taxType` (String): Type of tax

### SubCategory
- `categoryId` (ObjectId, required): Reference to parent Category
- `name` (String, required): SubCategory name
- `image` (String): Image URL
- `description` (String): SubCategory description
- `taxApplicability` (Boolean): Inherited from parent if not provided
- `tax` (Number): Inherited from parent if not provided

### Item
- `categoryId` (ObjectId): Reference to Category
- `subCategoryId` (ObjectId): Reference to SubCategory
- `name` (String, required): Item name
- `image` (String): Image URL
- `description` (String): Item description
- `taxApplicability` (Boolean, required): Whether tax applies
- `tax` (Number): Tax amount
- `baseAmount` (Number, required): Base price of the item
- `discount` (Number, default: 0): Discount amount
- `totalAmount` (Number): Automatically calculated as `baseAmount - discount`

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created successfully
- `400`: Bad request (validation errors)
- `404`: Resource not found
- `500`: Internal server error

Error responses follow this format:
```json
{
  "error": "Error message"
}
```

## Notes

- The application uses MongoDB connection pooling. Ensure your MongoDB instance is running before starting the server.
- All routes are prefixed with `/api/menu`.
- The server defaults to port 3000 if no PORT is specified in the environment variables.
- SubCategories automatically inherit tax settings from their parent Category if not explicitly provided.
- Items automatically calculate `totalAmount` when saved or updated with `baseAmount` and `discount`.

