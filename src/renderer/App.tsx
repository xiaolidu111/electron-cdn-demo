import React, { useState, useEffect } from 'react';
import './styles/App.css';

interface AppProps {}

const App: React.FC<AppProps> = () => {
  const fileType = {
    image: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_image.png',
    audio: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_audio.png',
    video: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_video.png',
    numbers: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_numbers.png',
    zip: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_zip.png',
    text: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_text.png',
    excel: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_excel.png',
    csv: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_csv.png',
    word: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_word.png',
    pdf: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_pdf.png',
    sketch: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_sketch.png',
    ppt: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_ppt.png',
    ps: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_ps.png',
    markdown: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_markdown.png',
    sql: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_sql.png',
    js: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_js.png',
    non: 'https://static.yximgs.com/kos/nlav10729/ic_vector_file_non.png',
  };
  
  return (
    <div className="app">
      <header>
        <h1>CDN测试</h1>
      </header>
      
      <div className="content">
        <div className="card">
          <div className="file-type-grid">
            {Object.entries(fileType).map(([type, iconUrl]) => (
              <div className="file-type-item" key={type}>
                <div className="file-icon-wrapper">
                  <img src={iconUrl} alt={`${type} 文件图标`} className="file-icon" />
                </div>
                <div className="file-type-name">{type}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <footer>
      </footer>
    </div>
  );
};

export default App;