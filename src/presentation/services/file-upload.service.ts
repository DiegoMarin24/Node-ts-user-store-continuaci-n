export class FileUploadService {
    constructor() {}

    private checkFolder( folderPath: string){
        throw new Error('Not Implemented');
    }


    public uploadSingle(
        file: any,
        folder: string = 'uploads',
        validExtensions: string[] = ['png', 'jpg', 'jpeg', 'gif'],
    ) {}

    public uploadMultiple(
        file: any[],
        folder: string = 'uploads',
        validExtensions: string[] = ['png', 'jpg', 'jpeg', 'gif'],
    ) {}

    
}