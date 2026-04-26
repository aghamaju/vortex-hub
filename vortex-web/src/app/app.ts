import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface QueueItem {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: number;
  extractor: string;
  status: 'queued' | 'downloading' | 'completed' | 'error' | 'ready';
  progress: number;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('vortex-web');
  private http = inject(HttpClient);
  
  isExtracting = signal(false);
  queue = signal<QueueItem[]>([]);
  view = signal<'downloader' | 'library'>('downloader');

  extract(url: string) {
    if (!url) return;
    this.isExtracting.set(true);

    const newItem: QueueItem = {
      id: Math.random().toString(36).substring(7),
      title: 'Processing Metadata...',
      url: url,
      thumbnail: '',
      duration: 0,
      extractor: '',
      status: 'queued',
      progress: 0
    };

    this.queue.update(q => [newItem, ...q]);
    
    this.http.post<any>('http://localhost:3000/api/metadata', { url }).subscribe({
      next: (response) => {
        console.log('Metadata fetched:', response);
        this.queue.update(q => q.map(item => 
          item.id === newItem.id 
            ? { ...item, title: response.title || 'Unknown Video', thumbnail: response.thumbnail, duration: response.duration, extractor: response.extractor, status: 'ready', progress: 100 } 
            : item
        ));
        this.isExtracting.set(false);
      },
      error: (error) => {
        console.error('Extraction failed:', error);
        this.queue.update(q => q.map(item => 
          item.id === newItem.id ? { ...item, status: 'error', title: 'Failed to process' } : item
        ));
        this.isExtracting.set(false);
      }
    });
  }
}
