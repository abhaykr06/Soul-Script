import conf from "../../conf/conf";
import { Client, ID, Query, Storage, TablesDB } from "appwrite";

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectID);
            this.databases = new TablesDB(this.client);
            this.bucket = new Storage(this.client);
    }
    async createPost(data){ //{title, slug, content, featureImage, status, userId}
        try {

            console.log("Creating post with data:", data) // debug
            return await this.databases.createRow(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                data.slug || ID.unique(), // slug,
                {
                     title: data.title,          // FIX: explicitly map fields
                    content: data.content,
                    featureImage: data.featureImage,
                    status: data.status,
                    userId: data.userId                  // title,
                                                         // content,
                                                         // featureImage,
                                                         // status,
                                                         // userId
                }
            )
        } catch (error) {
            console.log("CreatePost error:", error)
            throw error;
        }
    }
    async updatePost(slug, {title, content, featureImage, status} ){
        try {
            return await this.databases.updateRow(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug,
                {
                    title, 
                    content,
                    featureImage,
                    status,    
                }
            )
        } catch (error) {
            throw error
        }
    }
    async deletePost(slug){
        try {
            await this.databases.deleteRow(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug
            )
            return true
        } catch (error) {
            throw error
            return false
        }

    }
    async getPost(slug){
        try {
            return await this.databases.getRow(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug
            )
        } catch (error) {
            throw error
            return false 
        }
    }
    async getPosts(queries = [Query.equal('status', "active")]){
        try {
            return await this.databases.listRows(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                queries
            )
        } catch (error) {
            throw error
            return false
        }

    }
    //file uplooad method
    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketID,
                ID.unique(),
                file
            )
        } catch (error) {
            throw error
            return false
        }

    }
    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketID,
                fileId
            )
            return true
        } catch (error) {
            throw error
            return false
        }
    }
   getFileUrl(fileId){
    if(!fileId) return ""

    return this.bucket.getFileView(
        conf.appwriteBucketID,
        fileId
    )
}


}
const service = new Service()

export default service;