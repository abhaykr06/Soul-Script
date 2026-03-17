import React from 'react'
import {Editor} from '@tinymce/tinymce-react'
import {Controller} from 'react-hook-form'

export default function RTE({name, control, label, defaultValue= ''}) {
    return (
        <div className='w-full'>
            {label && <label className='inline-block  text-white mb-1 pl-1'>{label}</label>}
            <Controller
            name={name || 'Content'}
            control={control}
            render={({field : {onChange}})=>(
                <Editor
                  apiKey="tn59iet22ny4xempyiwb45crb8gfww3uiamjg0bnbl7j0o0g"
                  initialValue={defaultValue}
                  init={{
                      initialValue: defaultValue,
                      height: 500,
                      menubar: true,
                      plugins: [
                          "image",
                          "advlist",
                          "autolink",
                          "lists",
                          "link",
                          "image",
                          "charmap",
                          "preview",
                          "anchor",
                          "searchreplace",
                          "visualblocks",
                          "code",
                          "fullscreen",
                          "insertdatetime",
                          "media",
                          "table",
                          "code",
                          "help",
                          "wordcount",
                          "anchor",
                      ],
                      toolbar:
                      "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
                      content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
                      skin: "oxide-dark",
                      content_css: "dark",
                      
                  }}
                  onEditorChange={onChange}
                />
            )}
            />

        </div>
    )
}



