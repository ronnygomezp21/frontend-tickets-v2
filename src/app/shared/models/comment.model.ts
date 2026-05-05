export interface CommentUserProfile {
  id: string;
  name: string;
}

export interface CommentUser {
  id: string;
  name: string;
  email?: string;
  profile?: CommentUserProfile;
}

export interface Comment {
  id: string;
  content: string;
  ticket_id: string;
  user_id?: string;
  user?: CommentUser;
  created_at?: string;
}

export interface CreateCommentDto {
  content: string;
  ticket_id: string;
}
