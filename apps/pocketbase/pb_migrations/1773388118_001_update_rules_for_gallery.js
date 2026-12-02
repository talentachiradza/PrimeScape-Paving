/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("gallery");
  collection.listRule = "";
  collection.viewRule = "";
  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("gallery");
  collection.listRule = "@request.auth.collectionName = 'admin_users'";
  collection.viewRule = "@request.auth.collectionName = 'admin_users'";
  return app.save(collection);
})