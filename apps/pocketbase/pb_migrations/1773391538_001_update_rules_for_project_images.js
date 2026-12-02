/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("project_images");
  collection.createRule = "@request.auth.collectionName = 'admin_users'";
  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("project_images");
  collection.createRule = "@request.auth.collectionName = 'admin_users'";
  return app.save(collection);
})